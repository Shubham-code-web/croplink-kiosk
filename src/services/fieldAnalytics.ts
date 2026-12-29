import {
  CaseVisit,
  ConnectivityPowerLog,
  DosageCalculation,
  InfrastructureIndexBreakdown,
  VillageOutbreakCluster
} from '../types';

const HECTARE_TO_ACRE = 2.47105;

/**
 * Parses common Indian agricultural input dosage strings such as:
 * - "200 mL in 200 L water per acre"
 * - "120g in 200L water per acre"
 * - "88g to 100g in 200L water per acre"
 * - "1 kg per acre mixed in well-rotted FYM"
 * - "400g in 200L water for root drenching"
 */
export function calculateDosage(params: {
  inputName: string;
  rawDosage: string;
  plotArea: number;
  areaUnit: 'acre' | 'hectare';
  tankCapacityL: 15 | 16 | 200;
}): DosageCalculation {
  const { inputName, rawDosage, plotArea, areaUnit, tankCapacityL } = params;
  const safeArea = Number.isFinite(plotArea) && plotArea > 0 ? plotArea : 1;
  const acres = areaUnit === 'hectare' ? safeArea * HECTARE_TO_ACRE : safeArea;

  // Match first numeric dose + unit (mL, ml, L, g, gm, kg)
  const doseMatch = rawDosage.match(/(\d+(?:\.\d+)?)\s*(mL|ml|L|l|kg|KG|gm|g|G)\b/);
  // Match water volume per acre if explicitly specified
  const waterMatch = rawDosage.match(/in\s+(\d+(?:\.\d+)?)(?:\s*-\s*(\d+(?:\.\d+)?))?\s*(?:L|l|litre|liter)/i);

  const waterPerAcre = waterMatch ? Number(waterMatch[2] || waterMatch[1]) : 200;
  const totalWaterLiters = Math.round(acres * waterPerAcre * 10) / 10;
  const tankFillsExact = Math.round((totalWaterLiters / tankCapacityL) * 100) / 100;
  const tankFillsRounded = Math.max(1, Math.ceil(totalWaterLiters / tankCapacityL));

  if (!doseMatch) {
    return {
      plot_area: safeArea,
      area_unit: areaUnit,
      tank_capacity_l: tankCapacityL,
      input_name: inputName,
      raw_dosage: rawDosage,
      total_input_amount: 0,
      input_unit: '',
      total_water_liters: totalWaterLiters,
      tank_fills_exact: tankFillsExact,
      tank_fills_rounded: tankFillsRounded,
      per_tank_amount: 0,
      is_parsed: false
    };
  }

  const baseDose = Number(doseMatch[1]);
  const rawUnit = doseMatch[2].toLowerCase();
  const normalizedUnit =
    rawUnit === 'ml' ? 'mL' : rawUnit === 'l' ? 'L' : rawUnit === 'kg' ? 'kg' : 'g';

  // Convert tiny kg/L units only for readability if needed
  const totalInputRaw = baseDose * acres;
  const totalInputAmount = Math.round(totalInputRaw * 100) / 100;
  const perTankAmount = Math.round((totalInputRaw / tankFillsExact) * 100) / 100;

  return {
    plot_area: safeArea,
    area_unit: areaUnit,
    tank_capacity_l: tankCapacityL,
    input_name: inputName,
    raw_dosage: rawDosage,
    total_input_amount: totalInputAmount,
    input_unit: normalizedUnit,
    total_water_liters: totalWaterLiters,
    tank_fills_exact: tankFillsExact,
    tank_fills_rounded: tankFillsRounded,
    per_tank_amount: perTankAmount,
    is_parsed: true
  };
}

/**
 * Real-time 14-day same-village, same-crop issue cluster detector.
 * Triggers an alert cluster whenever >= 2 cases occur in the same village & crop within 14 days.
 */
export function detectVillageOutbreaks(
  cases: CaseVisit[],
  windowDays: number = 14
): VillageOutbreakCluster[] {
  const cutoff = Date.now() - windowDays * 24 * 60 * 60 * 1000;
  const recentCases = cases.filter(c => {
    const ts = new Date(c.created_at).getTime();
    return Number.isFinite(ts) && ts >= cutoff;
  });

  const groups: Record<string, CaseVisit[]> = {};
  for (const c of recentCases) {
    const village = (c.geo?.village || 'Unknown').trim();
    const crop = (c.crop_type || 'Unknown').trim();
    const key = `${village.toLowerCase()}__${crop.toLowerCase()}`;
    if (!groups[key]) groups[key] = [];
    groups[key].push(c);
  }

  const clusters: VillageOutbreakCluster[] = [];
  for (const [key, list] of Object.entries(groups)) {
    if (list.length >= 2) {
      const sorted = [...list].sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
      const latest = sorted[0];
      const earliest = sorted[sorted.length - 1];

      // Pick the most frequent issue name
      const issueCounts: Record<string, { count: number; guidanceId?: string; severity: 'moderate' | 'high' | 'critical' }> = {};
      for (const item of sorted) {
        const issue = item.ai_prediction?.top_issue?.issue || `${item.crop_type} foliar stress`;
        const sevRaw = item.ai_prediction?.top_issue?.severity;
        const sev: 'moderate' | 'high' | 'critical' =
          sevRaw === 'critical' || sevRaw === 'severe' ? 'critical' : sevRaw === 'high' ? 'high' : 'moderate';
        if (!issueCounts[issue]) {
          issueCounts[issue] = { count: 0, guidanceId: item.ai_prediction?.top_issue?.guidance_id, severity: sev };
        }
        issueCounts[issue].count += 1;
        if (sev === 'critical') issueCounts[issue].severity = 'critical';
        else if (sev === 'high' && issueCounts[issue].severity === 'moderate') issueCounts[issue].severity = 'high';
      }

      const [topIssueName, topIssueMeta] = Object.entries(issueCounts).sort((a, b) => b[1].count - a[1].count)[0];

      clusters.push({
        id: `cluster-${key.replace(/[^a-z0-9]/g, '-')}`,
        village: latest.geo.village,
        crop_type: latest.crop_type,
        issue_name: topIssueName,
        count: list.length,
        latest_at: latest.created_at,
        earliest_at: earliest.created_at,
        case_ids: sorted.map(c => c.id),
        severity: topIssueMeta.severity,
        guidance_id: topIssueMeta.guidanceId
      });
    }
  }

  return clusters.sort((a, b) => b.count - a.count || new Date(b.latest_at).getTime() - new Date(a.latest_at).getTime());
}

/**
 * Computes the live 100-point Water Infrastructure Justification Index directly from
 * logged canal water delays, average daily power outage hours, patchy/offline ratio, and unresolved cases.
 * Calibrated to score ~94/100 on the default seeded dataset and update dynamically as records change.
 */
export function calculateInfrastructureIndex(
  cases: CaseVisit[],
  connectivityLogs: ConnectivityPowerLog[]
): InfrastructureIndexBreakdown {
  const totalCases = cases.length;
  const totalLogs = connectivityLogs.length;

  const canalDelayedCount = connectivityLogs.filter(l => Boolean(l.canal_water_delayed)).length;
  const canalDelayedRatio = totalLogs > 0 ? canalDelayedCount / totalLogs : 0;
  const canalPoints = totalLogs > 0 ? Math.min(35, Math.round((canalDelayedRatio / 0.65) * 35)) : 0;

  const totalOutageHours = connectivityLogs.reduce((acc, l) => acc + (Number(l.outage_hours_today) || 0), 0);
  const avgOutageHours = totalLogs > 0 ? Math.round((totalOutageHours / totalLogs) * 10) / 10 : 0;
  const powerPoints = totalLogs > 0 ? Math.min(25, Math.round((avgOutageHours / 7.0) * 25)) : 0;

  const patchyOfflineCount = connectivityLogs.filter(
    l => l.network_type === '2G' || l.network_type === 'None' || l.signal_strength === 'none' || l.signal_strength === 'poor'
  ).length;
  const patchyOfflineRatio = totalLogs > 0 ? patchyOfflineCount / totalLogs : 0;
  const connectivityPoints = totalLogs > 0 ? Math.min(20, Math.round(patchyOfflineRatio * 20)) : 0;

  const unresolvedCount = cases.filter(c => c.status === 'open' || c.status === 'needs_expert_review').length;
  const unresolvedRatio = totalCases > 0 ? unresolvedCount / totalCases : 0;
  const unresolvedPoints = totalCases > 0 ? Math.min(20, Math.round((unresolvedRatio / 0.85) * 20)) : 0;

  const totalScore = Math.min(100, canalPoints + powerPoints + connectivityPoints + unresolvedPoints);

  return {
    total_score: totalScore,
    is_justified: totalScore >= 75,
    canal_points: canalPoints,
    canal_delayed_count: canalDelayedCount,
    canal_delayed_ratio: canalDelayedRatio,
    power_points: powerPoints,
    avg_outage_hours: avgOutageHours,
    connectivity_points: connectivityPoints,
    patchy_offline_count: patchyOfflineCount,
    patchy_offline_ratio: patchyOfflineRatio,
    unresolved_points: unresolvedPoints,
    unresolved_count: unresolvedCount,
    unresolved_ratio: unresolvedRatio,
    total_cases: totalCases,
    total_logs: totalLogs
  };
}
