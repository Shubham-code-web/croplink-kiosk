import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  MessageSquare,
  Send,
  Camera,
  ImagePlus,
  Mic,
  Square,
  Volume2,
  VolumeX,
  Trash2,
  X,
  Maximize2,
  WifiOff,
  Zap,
  Sparkles,
  Leaf,
  RefreshCw,
  SwitchCamera,
  AlertCircle,
} from 'lucide-react';
import { AiPrediction, ChatMessage, KioskProfile, NetworkSimulationMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { kioskStorage } from '../services/storage';
import { generateOfflineChatbotReply } from '../services/chatbotKnowledge';
import { runOfflineAiDiagnosis } from '../services/offlineAi';

interface KisanSahayakChatbotProps {
  networkMode: NetworkSimulationMode;
  kioskProfile: KioskProfile;
  variant?: 'tab' | 'drawer';
  onCloseDrawer?: () => void;
  onExpandToTab?: () => void;
}

const MAX_CAMERA_DIMENSION = 1024;
const AUDIO_MIME_CANDIDATES = [
  'audio/webm;codecs=opus',
  'audio/webm',
  'audio/mp4',
  'audio/ogg;codecs=opus',
];

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getSupportedAudioMimeType(): string {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return '';
  }
  for (const candidate of AUDIO_MIME_CANDIDATES) {
    try {
      if (MediaRecorder.isTypeSupported(candidate)) {
        return candidate;
      }
    } catch {
      // continue checking next candidate
    }
  }
  return '';
}

function stopStreamTracks(stream: MediaStream | null) {
  if (!stream) return;
  try {
    stream.getTracks().forEach((track) => {
      try {
        track.stop();
      } catch {
        // ignore
      }
    });
  } catch {
    // ignore
  }
}

// Safely render **bold** spans without raw HTML injection
const SafeFormattedMessage: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed break-words">
      {lines.map((line, lineIdx) => {
        if (!line.trim()) return <div key={lineIdx} className="h-1" />;
        const segments = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={lineIdx}>
            {segments.map((seg, i) => {
              if (seg.startsWith('**') && seg.endsWith('**') && seg.length > 4) {
                return (
                  <strong key={i} className="font-bold">
                    {seg.slice(2, -2)}
                  </strong>
                );
              }
              return <React.Fragment key={i}>{seg}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
};

export const KisanSahayakChatbot: React.FC<KisanSahayakChatbotProps> = ({
  networkMode,
  kioskProfile,
  variant = 'tab',
  onCloseDrawer,
  onExpandToTab,
}) => {
  const { t, language, speechLocale } = useLanguage();

  const [messages, setMessages] = useState<ChatMessage[]>(() => kioskStorage.getChatHistory());
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);

  // Photo attachment state (Gallery uses separate <input type="file">; Camera NEVER uses <input type="file">)
  const [attachedImage, setAttachedImage] = useState<{
    dataUrl: string;
    mimeType: string;
    offlineDiagnosis?: AiPrediction;
  } | null>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  // Live Camera Viewfinder Modal state
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraFacingMode, setCameraFacingMode] = useState<'environment' | 'user'>('environment');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [isCameraStarting, setIsCameraStarting] = useState(false);
  const [hasMultipleCameras, setHasMultipleCameras] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cameraStreamRef = useRef<MediaStream | null>(null);

  // Audio recording state (MediaRecorder primary + optional SpeechRecognition transcript)
  const [isRecordingAudio, setIsRecordingAudio] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [attachedAudio, setAttachedAudio] = useState<{ dataUrl: string; mimeType: string } | null>(null);
  const [voiceStatusNote, setVoiceStatusNote] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const speechRecRef = useRef<any>(null);
  const stopActionRef = useRef<'attach' | 'send' | 'cancel'>('attach');
  const liveTranscriptRef = useRef('');

  // TTS playback state
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Sync messages to localStorage (croplink_chat_history)
  useEffect(() => {
    kioskStorage.saveChatHistory(messages);
  }, [messages]);

  // Auto-scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  const stopCameraStream = useCallback(() => {
    stopStreamTracks(cameraStreamRef.current);
    cameraStreamRef.current = null;
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const stopRecordingTimer = useCallback(() => {
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
  }, []);

  const stopSpeechRecognition = useCallback(() => {
    if (speechRecRef.current) {
      try {
        speechRecRef.current.onresult = null;
        speechRecRef.current.onerror = null;
        speechRecRef.current.onend = null;
        speechRecRef.current.stop();
      } catch {
        // ignore
      }
      speechRecRef.current = null;
    }
  }, []);

  const showVoiceError = useCallback((message: string) => {
    setVoiceStatusNote(message);
    window.setTimeout(() => {
      setVoiceStatusNote((prev) => (prev === message ? null : prev));
    }, 5500);
  }, []);

  // Cleanup camera, mic, speech recognition, timers & TTS on unmount
  useEffect(() => {
    return () => {
      stopCameraStream();
      stopRecordingTimer();
      stopSpeechRecognition();
      stopActionRef.current = 'cancel';
      try {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop();
        }
      } catch {
        // ignore
      }
      stopStreamTracks(micStreamRef.current);
      micStreamRef.current = null;
      try {
        window.speechSynthesis?.cancel();
      } catch {
        // ignore
      }
    };
  }, [stopCameraStream, stopRecordingTimer, stopSpeechRecognition]);

  // Start live camera stream inside the viewfinder modal
  const startCamera = useCallback(
    async (facing: 'environment' | 'user') => {
      stopCameraStream();
      setCameraError(null);
      setIsCameraStarting(true);

      if (typeof window === 'undefined' || !window.isSecureContext) {
        setIsCameraStarting(false);
        setCameraError(t.chatbot.cameraErrorInsecure);
        return;
      }

      if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
        setIsCameraStarting(false);
        setCameraError(t.chatbot.cameraErrorNotFound);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: facing } },
          audio: false,
        });
        cameraStreamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          try {
            await videoRef.current.play();
          } catch {
            // autoplay muted will handle once metadata arrives
          }
        }

        // Check whether multiple cameras exist so we can show Flip Camera toggle
        if (typeof navigator.mediaDevices.enumerateDevices === 'function') {
          try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            const videoInputs = devices.filter((d) => d.kind === 'videoinput');
            setHasMultipleCameras(videoInputs.length > 1);
          } catch {
            setHasMultipleCameras(false);
          }
        }
      } catch (err: any) {
        stopCameraStream();
        const errName = err?.name || '';
        if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError' || errName === 'SecurityError') {
          setCameraError(t.chatbot.cameraErrorDenied);
        } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError' || errName === 'OverconstrainedError') {
          setCameraError(t.chatbot.cameraErrorNotFound);
        } else {
          setCameraError(t.chatbot.cameraErrorGeneric);
        }
      } finally {
        setIsCameraStarting(false);
      }
    },
    [stopCameraStream, t.chatbot]
  );

  // Trigger camera startup whenever modal opens or facing mode flips
  useEffect(() => {
    if (isCameraOpen) {
      startCamera(cameraFacingMode);
    } else {
      stopCameraStream();
      setCameraError(null);
      setIsCameraStarting(false);
    }
  }, [isCameraOpen, cameraFacingMode, startCamera, stopCameraStream]);

  const handleOpenCamera = () => {
    setCameraError(null);
    setIsCameraOpen(true);
  };

  const handleCloseCamera = () => {
    stopCameraStream();
    setIsCameraOpen(false);
  };

  const handleFlipCamera = () => {
    setCameraFacingMode((prev) => (prev === 'environment' ? 'user' : 'environment'));
  };

  const handleCaptureFrame = async () => {
    const video = videoRef.current;
    if (!video || !cameraStreamRef.current) return;

    const srcWidth = video.videoWidth || 1024;
    const srcHeight = video.videoHeight || 768;
    const scale = Math.min(1, MAX_CAMERA_DIMENSION / Math.max(srcWidth, srcHeight));
    const targetWidth = Math.max(1, Math.round(srcWidth * scale));
    const targetHeight = Math.max(1, Math.round(srcHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, targetWidth, targetHeight);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8);

    // Stop camera tracks immediately and close modal
    stopCameraStream();
    setIsCameraOpen(false);

    // Attach captured frame; run local offline diagnosis immediately when offline
    let offlineDiagnosis: AiPrediction | undefined;
    if (networkMode === 'offline') {
      try {
        offlineDiagnosis = await runOfflineAiDiagnosis({
          cropType: 'Unknown',
          growthStage: 'vegetative',
          symptoms: [],
          description: inputText.trim(),
          images: [{ dataUrl, type: 'close_up' }],
        });
      } catch {
        offlineDiagnosis = undefined;
      }
    }

    setAttachedImage({
      dataUrl,
      mimeType: 'image/jpeg',
      offlineDiagnosis,
    });
  };

  const handleGalleryFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const dataUrl = reader.result;
        let offlineDiagnosis: AiPrediction | undefined;
        if (networkMode === 'offline') {
          try {
            offlineDiagnosis = await runOfflineAiDiagnosis({
              cropType: 'Unknown',
              growthStage: 'vegetative',
              symptoms: [],
              description: inputText.trim(),
              images: [{ dataUrl, type: 'close_up' }],
            });
          } catch {
            offlineDiagnosis = undefined;
          }
        }
        setAttachedImage({
          dataUrl,
          mimeType: file.type || 'image/jpeg',
          offlineDiagnosis,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const sendMessage = useCallback(
    async (
      overrideText?: string,
      overrideAudio?: { dataUrl: string; mimeType: string } | null
    ) => {
      const text = (overrideText !== undefined ? overrideText : inputText).trim();
      const currentImage = attachedImage;
      const currentAudio = overrideAudio !== undefined ? overrideAudio : attachedAudio;

      if (!text && !currentImage && !currentAudio) return;
      if (isSending) return;

      const userMsg: ChatMessage = {
        id: `chat-u-${Date.now().toString(36)}`,
        role: 'user',
        text:
          text ||
          (currentAudio && currentImage
            ? `${t.chatbot.attachedPhotoLabel} · ${t.chatbot.attachedAudioLabel}`
            : currentAudio
            ? t.chatbot.attachedAudioLabel
            : t.chatbot.attachedPhotoLabel),
        timestamp: new Date().toISOString(),
        language,
        imageDataUrl: currentImage?.dataUrl,
        imageMimeType: currentImage?.mimeType,
        audioDataUrl: currentAudio?.dataUrl,
        audioMimeType: currentAudio?.mimeType,
      };

      const historySnapshot = messages;
      setMessages((prev) => [...prev, userMsg]);
      setInputText('');
      setAttachedImage(null);
      setAttachedAudio(null);
      setIsSending(true);

      try {
        // Offline mode -> respond immediately using local knowledge base + guidance matcher + offline canvas AI
        if (networkMode === 'offline') {
          const isAudioOnly = Boolean(currentAudio && !text && !currentImage);
          if (isAudioOnly) {
            const botMsg: ChatMessage = {
              id: `chat-a-${Date.now().toString(36)}`,
              role: 'assistant',
              text: t.chatbot.voiceQueuedNote,
              timestamp: new Date().toISOString(),
              language,
              mode: 'queued_voice_note',
            };
            setMessages((prev) => [...prev, botMsg]);
            return;
          }

          const local = await generateOfflineChatbotReply({
            message: text,
            language,
            imageDataUrl: currentImage?.dataUrl,
          });
          const botMsg: ChatMessage = {
            id: `chat-a-${Date.now().toString(36)}`,
            role: 'assistant',
            text: local.text,
            timestamp: new Date().toISOString(),
            language,
            mode: 'offline_knowledge',
            offlineDiagnosis: local.offlineDiagnosis || currentImage?.offlineDiagnosis,
          };
          setMessages((prev) => [...prev, botMsg]);
          return;
        }

        // Online 4G / Patchy 2G (keep 2.4s simulated delay for patchy_2g)
        if (networkMode === 'patchy_2g') {
          await new Promise((resolve) => setTimeout(resolve, 2400));
        }

        let usedGemini = false;
        try {
          const response = await fetch('/api/chatbot', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: text,
              language,
              history: historySnapshot.slice(-8).map((m) => ({ role: m.role, text: m.text })),
              imageBase64: currentImage?.dataUrl,
              imageMimeType: currentImage?.mimeType,
              audioBase64: currentAudio?.dataUrl,
              audioMimeType: currentAudio?.mimeType,
              kioskContext: {
                kioskName: kioskProfile.name,
                village: kioskProfile.village,
                district: kioskProfile.district,
                state: kioskProfile.state,
              },
            }),
          });

          if (response.ok) {
            const data = await response.json();
            if (data.success && data.reply) {
              usedGemini = true;
              const botMsg: ChatMessage = {
                id: `chat-a-${Date.now().toString(36)}`,
                role: 'assistant',
                text: data.reply,
                timestamp: new Date().toISOString(),
                language,
                mode: 'gemini',
              };
              setMessages((prev) => [...prev, botMsg]);
            }
          }
        } catch {
          // graceful fallback below
        }

        if (!usedGemini) {
          const isAudioOnly = Boolean(currentAudio && !text && !currentImage);
          const local = await generateOfflineChatbotReply({
            message: text,
            language,
            imageDataUrl: currentImage?.dataUrl,
          });
          const botMsg: ChatMessage = {
            id: `chat-a-${Date.now().toString(36)}`,
            role: 'assistant',
            text: isAudioOnly ? t.chatbot.voiceQueuedNote : local.text,
            timestamp: new Date().toISOString(),
            language,
            mode: isAudioOnly ? 'queued_voice_note' : 'offline_knowledge',
            offlineDiagnosis: local.offlineDiagnosis || currentImage?.offlineDiagnosis,
          };
          setMessages((prev) => [...prev, botMsg]);
        }
      } finally {
        setIsSending(false);
      }
    },
    [attachedAudio, attachedImage, inputText, isSending, kioskProfile, language, messages, networkMode, t.chatbot]
  );

  // Start primary voice recording via MediaRecorder + optional parallel SpeechRecognition transcript
  const startVoiceRecording = async () => {
    if (isRecordingAudio || isSending) return;
    setVoiceStatusNote(null);

    if (typeof window === 'undefined' || !window.isSecureContext) {
      showVoiceError(t.chatbot.micErrorInsecure);
      return;
    }

    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function' || typeof MediaRecorder === 'undefined') {
      showVoiceError(t.chatbot.micErrorUnsupported);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      const selectedMime = getSupportedAudioMimeType();
      const recorder = selectedMime
        ? new MediaRecorder(stream, { mimeType: selectedMime })
        : new MediaRecorder(stream);

      audioChunksRef.current = [];
      liveTranscriptRef.current = '';
      setLiveTranscript('');
      setRecordingSeconds(0);
      stopActionRef.current = 'attach';

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          audioChunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = () => {
        stopRecordingTimer();
        stopSpeechRecognition();
        stopStreamTracks(micStreamRef.current);
        micStreamRef.current = null;
        mediaRecorderRef.current = null;
        setIsRecordingAudio(false);

        const action = stopActionRef.current;
        const capturedTranscript = liveTranscriptRef.current.trim();
        const chunks = audioChunksRef.current;
        audioChunksRef.current = [];

        if (action === 'cancel' || chunks.length === 0) {
          setLiveTranscript('');
          liveTranscriptRef.current = '';
          return;
        }

        const rawMime = recorder.mimeType || selectedMime || 'audio/webm';
        const cleanMime = rawMime.split(';')[0].trim() || 'audio/webm';
        const blob = new Blob(chunks, { type: rawMime });

        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result !== 'string') return;
          const audioPayload = { dataUrl: reader.result, mimeType: cleanMime };
          const combinedText = capturedTranscript
            ? inputText.trim()
              ? `${inputText.trim()} ${capturedTranscript}`
              : capturedTranscript
            : inputText.trim();

          setLiveTranscript('');
          liveTranscriptRef.current = '';

          if (action === 'send') {
            sendMessage(combinedText, audioPayload);
          } else {
            setAttachedAudio(audioPayload);
            if (capturedTranscript) {
              setInputText(combinedText);
            }
          }
        };
        reader.readAsDataURL(blob);
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setIsRecordingAudio(true);

      // Start live elapsed timer (mm:ss)
      stopRecordingTimer();
      recordingTimerRef.current = setInterval(() => {
        setRecordingSeconds((prev) => prev + 1);
      }, 1000);

      // Optional parallel SpeechRecognition for live transcription (never stops MediaRecorder on error)
      try {
        const SpeechRecognitionCtor =
          (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRecognitionCtor) {
          const rec = new SpeechRecognitionCtor();
          rec.lang = speechLocale;
          rec.continuous = true;
          rec.interimResults = true;
          rec.onresult = (event: any) => {
            try {
              let fullText = '';
              for (let i = 0; i < event.results.length; i++) {
                const seg = event.results[i]?.[0]?.transcript || '';
                if (seg) fullText += `${seg} `;
              }
              const cleaned = fullText.trim();
              if (cleaned) {
                liveTranscriptRef.current = cleaned;
                setLiveTranscript(cleaned);
              }
            } catch {
              // keep MediaRecorder running
            }
          };
          rec.onerror = () => {
            // Silently ignore speech recognition errors (e.g., offline) so MediaRecorder continues reliably
          };
          rec.onend = () => {
            // Do not touch MediaRecorder
          };
          speechRecRef.current = rec;
          rec.start();
        }
      } catch {
        // Optional transcript unavailable; MediaRecorder keeps recording cleanly
      }
    } catch (err: any) {
      stopStreamTracks(micStreamRef.current);
      micStreamRef.current = null;
      stopRecordingTimer();
      stopSpeechRecognition();
      setIsRecordingAudio(false);

      const errName = err?.name || '';
      if (errName === 'NotAllowedError' || errName === 'PermissionDeniedError' || errName === 'SecurityError') {
        showVoiceError(t.chatbot.micErrorDenied);
      } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
        showVoiceError(t.chatbot.micErrorNotFound);
      } else {
        showVoiceError(t.chatbot.micErrorUnsupported);
      }
    }
  };

  const finishVoiceRecording = (action: 'attach' | 'send' | 'cancel') => {
    stopActionRef.current = action;
    stopRecordingTimer();
    stopSpeechRecognition();

    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== 'inactive') {
      try {
        recorder.stop();
      } catch {
        stopStreamTracks(micStreamRef.current);
        micStreamRef.current = null;
        mediaRecorderRef.current = null;
        setIsRecordingAudio(false);
      }
    } else {
      stopStreamTracks(micStreamRef.current);
      micStreamRef.current = null;
      mediaRecorderRef.current = null;
      setIsRecordingAudio(false);
    }
  };

  // Text-to-speech playback for assistant replies
  const handleToggleSpeak = (msg: ChatMessage) => {
    if (!('speechSynthesis' in window)) {
      showVoiceError(t.chatbot.ttsUnsupported);
      return;
    }

    if (speakingMessageId === msg.id) {
      window.speechSynthesis.cancel();
      setSpeakingMessageId(null);
      return;
    }

    window.speechSynthesis.cancel();
    const cleanText = msg.text.replace(/\*\*/g, '').replace(/[•]/g, ', ');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = speechLocale;
    utterance.rate = 0.95;
    utterance.onend = () => setSpeakingMessageId(null);
    utterance.onerror = () => setSpeakingMessageId(null);
    setSpeakingMessageId(msg.id);
    window.speechSynthesis.speak(utterance);
  };

  const handleClearChat = () => {
    if (messages.length === 0) return;
    if (window.confirm(t.chatbot.clearConfirm)) {
      setMessages([]);
      kioskStorage.clearChatHistory();
      window.speechSynthesis?.cancel();
      setSpeakingMessageId(null);
    }
  };

  const quickPrompts = [
    { key: 'schemes', label: t.chatbot.quickPrompts.schemes },
    { key: 'pests', label: t.chatbot.quickPrompts.pests },
    { key: 'fertilizer', label: t.chatbot.quickPrompts.fertilizer },
    { key: 'irrigation', label: t.chatbot.quickPrompts.irrigation },
    { key: 'organic', label: t.chatbot.quickPrompts.organic },
    { key: 'storage', label: t.chatbot.quickPrompts.storage },
  ];

  const containerHeight =
    variant === 'drawer'
      ? 'h-full'
      : 'min-h-[600px] h-[calc(100vh-220px)] max-h-[820px]';

  return (
    <>
      <div className={`bg-white rounded-2xl border border-stone-200 shadow-sm flex flex-col overflow-hidden ${containerHeight}`}>
        {/* Header */}
        <div className="bg-stone-900 text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center shrink-0">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold font-display truncate">{t.chatbot.name}</h2>
              <p className="text-[11px] text-stone-400 truncate">
                {t.chatbot.networkStatusPrefix}:{' '}
                {networkMode === 'offline'
                  ? t.chatbot.modeOffline
                  : networkMode === 'patchy_2g'
                  ? t.chatbot.modePatchy
                  : t.chatbot.modeGemini}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {variant === 'drawer' && onExpandToTab && (
              <button
                type="button"
                onClick={onExpandToTab}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 transition-colors"
                title={t.chatbot.openFullTab}
                aria-label={t.chatbot.openFullTab}
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            )}
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClearChat}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-stone-300 hover:text-rose-300 hover:bg-stone-800 transition-colors"
                title={t.chatbot.clearChat}
                aria-label={t.chatbot.clearChat}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            {variant === 'drawer' && onCloseDrawer && (
              <button
                type="button"
                onClick={onCloseDrawer}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg text-stone-300 hover:text-white hover:bg-stone-800 transition-colors"
                aria-label={t.close}
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Mode Notice Strip when offline/patchy */}
        {networkMode !== 'online' && (
          <div
            className={`px-4 py-1.5 text-[11px] font-medium flex items-center gap-2 shrink-0 border-b ${
              networkMode === 'offline'
                ? 'bg-amber-50 text-amber-900 border-amber-200'
                : 'bg-stone-100 text-stone-700 border-stone-200'
            }`}
          >
            {networkMode === 'offline' ? (
              <WifiOff className="w-3.5 h-3.5 shrink-0 text-amber-700" />
            ) : (
              <Zap className="w-3.5 h-3.5 shrink-0 text-amber-600" />
            )}
            <span className="truncate">
              {networkMode === 'offline' ? t.chatbot.modeOffline : t.chatbot.modePatchy}
            </span>
          </div>
        )}

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-50/70">
          {messages.length === 0 && (
            <div className="bg-white border border-stone-200 rounded-2xl p-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-stone-900 font-display">
                    {t.chatbot.welcomeTitle}
                  </h3>
                  <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                    {t.chatbot.welcomeMessage}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {quickPrompts.map((qp) => (
                  <button
                    key={qp.key}
                    type="button"
                    onClick={() => sendMessage(qp.label)}
                    className="min-h-[44px] text-left px-3 py-2 rounded-xl border border-stone-200 bg-stone-50 hover:bg-emerald-50 hover:border-emerald-300 text-xs font-semibold text-stone-800 transition-colors"
                  >
                    {qp.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            return (
              <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[90%] sm:max-w-[82%] rounded-2xl px-4 py-3 text-xs sm:text-sm ${
                    isUser
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white text-stone-900 border border-stone-200'
                  }`}
                >
                  {/* Mode caption for assistant replies */}
                  {!isUser && (
                    <div className="flex items-center justify-between gap-3 mb-1.5 text-[11px] text-stone-500">
                      <span className="font-semibold flex items-center gap-1">
                        {msg.mode === 'gemini' ? (
                          <Sparkles className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <WifiOff className="w-3 h-3 text-amber-600" />
                        )}
                        {msg.mode === 'gemini'
                          ? t.chatbot.modeGemini
                          : msg.mode === 'queued_voice_note'
                          ? t.chatbot.modeQueuedVoice
                          : t.chatbot.modeOffline}
                      </span>

                      <button
                        type="button"
                        onClick={() => handleToggleSpeak(msg)}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold text-stone-600 hover:bg-stone-100 transition-colors min-h-[32px]"
                        aria-label={speakingMessageId === msg.id ? t.stopSpeaking : t.readAloud}
                      >
                        {speakingMessageId === msg.id ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5 text-rose-600" />
                            <span>{t.stopSpeaking}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5 text-emerald-700" />
                            <span>{t.readAloud}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Attached image preview */}
                  {msg.imageDataUrl && (
                    <div className="mb-2 rounded-xl overflow-hidden border border-black/10">
                      <img
                        src={msg.imageDataUrl}
                        alt={t.chatbot.attachedPhotoLabel}
                        referrerPolicy="no-referrer"
                        className="max-h-56 w-full object-cover"
                      />
                    </div>
                  )}

                  {/* Attached audio player */}
                  {msg.audioDataUrl && (
                    <div className="mb-2">
                      <audio controls src={msg.audioDataUrl} className="w-full max-w-[260px] h-9" />
                    </div>
                  )}

                  {/* Offline photo diagnosis metadata */}
                  {msg.offlineDiagnosis && (
                    <div className="mb-2 pb-1.5 border-b border-stone-100 text-[11px] text-emerald-800 font-semibold tabular-nums">
                      {t.chatbot.offlineDiagnosisBadge}: {msg.offlineDiagnosis.top_issue.issue} ({msg.offlineDiagnosis.top_issue.confidence}%)
                    </div>
                  )}

                  <SafeFormattedMessage text={msg.text} />

                  <div className={`mt-1.5 text-[10px] tabular-nums ${isUser ? 'text-emerald-200 text-right' : 'text-stone-400'}`}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            );
          })}

          {isSending && (
            <div className="flex justify-start">
              <div className="bg-white border border-stone-200 rounded-2xl px-4 py-3 text-xs text-stone-600 flex items-center gap-2">
                <RefreshCw className="w-4 h-4 text-emerald-600 animate-spin" />
                <span>{t.chatbot.thinking}</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Prompts Strip */}
        {messages.length > 0 && (
          <div className="px-3 py-2 bg-white border-t border-stone-100 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
            {quickPrompts.map((qp) => (
              <button
                key={qp.key}
                type="button"
                onClick={() => sendMessage(qp.label)}
                disabled={isSending || isRecordingAudio}
                className="px-3 py-1.5 rounded-lg border border-stone-200 bg-stone-50 hover:bg-emerald-50 text-[11px] font-semibold text-stone-700 whitespace-nowrap shrink-0 transition-colors min-h-[36px] disabled:opacity-50"
              >
                {qp.label}
              </button>
            ))}
          </div>
        )}

        {/* Voice error / helper banner */}
        {voiceStatusNote && (
          <div className="px-3 sm:px-4 py-2 bg-rose-50 border-t border-rose-200 text-xs text-rose-900 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{voiceStatusNote}</span>
            </div>
            <button
              type="button"
              onClick={() => setVoiceStatusNote(null)}
              className="p-1 text-rose-500 hover:text-rose-800 shrink-0"
              aria-label={t.close}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Pending attachments preview */}
        {(attachedImage || attachedAudio) && !isRecordingAudio && (
          <div className="px-3 py-2 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center gap-2 shrink-0">
            {attachedImage && (
              <div className="relative flex items-center gap-2 bg-white border border-stone-200 rounded-xl p-1.5 pr-2 max-w-full">
                <img
                  src={attachedImage.dataUrl}
                  alt={t.chatbot.attachedPhotoLabel}
                  className="w-10 h-10 rounded-lg object-cover shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[11px] font-semibold text-stone-800 block truncate">
                    {t.chatbot.attachedPhotoLabel}
                  </span>
                  {attachedImage.offlineDiagnosis && (
                    <span className="text-[10px] font-medium text-emerald-700 block truncate tabular-nums">
                      {t.chatbot.offlineDiagnosisBadge}: {attachedImage.offlineDiagnosis.top_issue.issue} ({attachedImage.offlineDiagnosis.top_issue.confidence}%)
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setAttachedImage(null)}
                  className="min-h-[32px] min-w-[32px] flex items-center justify-center text-stone-400 hover:text-rose-600 shrink-0"
                  aria-label={t.chatbot.removeAttachment}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
            {attachedAudio && (
              <div className="flex items-center gap-2 bg-white border border-stone-200 rounded-xl p-1.5 pr-2 max-w-full">
                <audio controls src={attachedAudio.dataUrl} className="h-8 w-44 sm:w-52 max-w-[65vw]" />
                <button
                  type="button"
                  onClick={() => setAttachedAudio(null)}
                  className="min-h-[32px] min-w-[32px] flex items-center justify-center text-stone-400 hover:text-rose-600 shrink-0"
                  aria-label={t.chatbot.removeAttachment}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Composer */}
        <div className="p-3 bg-white border-t border-stone-200 shrink-0">
          {/* Separate Gallery file picker only — Camera button NEVER triggers this input */}
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            onChange={handleGalleryFile}
            className="hidden"
          />

          {isRecordingAudio ? (
            /* Active Voice Recording Bar */
            <div className="bg-rose-50 border border-rose-200 rounded-xl p-2.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse shrink-0" />
                  <span className="text-xs font-bold text-rose-900">{t.chatbot.recordingActiveLabel}</span>
                  <span className="text-xs font-mono font-bold text-rose-700 bg-white px-2 py-0.5 rounded border border-rose-200 tabular-nums">
                    {formatTimer(recordingSeconds)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => finishVoiceRecording('cancel')}
                    className="min-h-[40px] px-3 rounded-lg border border-stone-300 bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold"
                  >
                    {t.chatbot.cancelRecording}
                  </button>
                  <button
                    type="button"
                    onClick={() => finishVoiceRecording('attach')}
                    className="min-h-[40px] px-3 rounded-lg border border-rose-300 bg-white hover:bg-rose-100 text-rose-800 text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Square className="w-3 h-3 fill-current" />
                    <span>{t.chatbot.stopAndAttach}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => finishVoiceRecording('send')}
                    className="min-h-[40px] px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{t.chatbot.stopAndSend}</span>
                  </button>
                </div>
              </div>

              {liveTranscript && (
                <p className="text-xs text-stone-700 bg-white/90 border border-rose-100 rounded-lg px-2.5 py-1.5 break-words">
                  “{liveTranscript}”
                </p>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              {/* Camera button -> Live Viewfinder Modal ONLY (no file picker) */}
              <button
                type="button"
                onClick={handleOpenCamera}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 shrink-0 transition-colors"
                title={t.chatbot.cameraPhoto}
                aria-label={t.chatbot.cameraPhoto}
              >
                <Camera className="w-4 h-4" />
              </button>

              {/* Separate Gallery button */}
              <button
                type="button"
                onClick={() => galleryInputRef.current?.click()}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-700 shrink-0 transition-colors"
                title={t.chatbot.galleryPhoto}
                aria-label={t.chatbot.galleryPhoto}
              >
                <ImagePlus className="w-4 h-4" />
              </button>

              {/* Text input */}
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder={t.chatbot.inputPlaceholder}
                className="flex-1 min-w-0 h-[44px] px-3 rounded-xl border border-stone-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
              />

              {/* Primary Mic button -> MediaRecorder + optional SpeechRecognition */}
              <button
                type="button"
                onClick={startVoiceRecording}
                disabled={isSending}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-stone-200 bg-stone-50 hover:bg-emerald-50 hover:border-emerald-300 text-stone-700 hover:text-emerald-800 shrink-0 transition-colors disabled:opacity-50"
                title={t.recordAudio}
                aria-label={t.recordAudio}
              >
                <Mic className="w-4 h-4" />
              </button>

              {/* Send */}
              <button
                type="button"
                disabled={isSending || (!inputText.trim() && !attachedImage && !attachedAudio)}
                onClick={() => sendMessage()}
                className="min-h-[44px] min-w-[44px] px-3 flex items-center justify-center rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 text-white shrink-0 transition-colors"
                aria-label={t.send}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Live Camera-Only Viewfinder Modal (NEVER falls back to file chooser) */}
      {isCameraOpen && (
        <div
          className="fixed inset-0 z-[70] bg-stone-950/90 backdrop-blur-xs flex items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.chatbot.cameraModalTitle}
        >
          <div className="bg-stone-950 text-white w-full h-full sm:h-auto sm:max-w-xl sm:rounded-2xl overflow-hidden flex flex-col border border-stone-800 shadow-2xl">
            {/* Modal Header */}
            <div className="px-4 py-3 flex items-center justify-between gap-2 bg-stone-900 border-b border-stone-800 shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <Camera className="w-4 h-4 text-emerald-400 shrink-0" />
                <h3 className="text-sm font-bold truncate">{t.chatbot.cameraModalTitle}</h3>
              </div>
              <button
                type="button"
                onClick={handleCloseCamera}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-stone-300 hover:text-white hover:bg-stone-800"
                aria-label={t.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live Video Viewfinder or Localized Error */}
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[300px] sm:min-h-[360px] overflow-hidden">
              {cameraError ? (
                <div className="p-6 max-w-sm text-center space-y-4">
                  <div className="w-12 h-12 mx-auto rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <p className="text-sm text-stone-200 leading-relaxed">{cameraError}</p>
                  <button
                    type="button"
                    onClick={() => startCamera(cameraFacingMode)}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>{t.chatbot.cameraRetry}</span>
                  </button>
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-contain max-h-[70vh]"
                  />
                  {isCameraStarting && (
                    <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-2 text-xs text-stone-300">
                      <RefreshCw className="w-6 h-6 animate-spin text-emerald-400" />
                      <span>{t.chatbot.cameraStarting}</span>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Camera Controls */}
            <div className="px-4 py-4 bg-stone-900 border-t border-stone-800 flex items-center justify-between gap-3 shrink-0 pb-safe">
              <div className="w-24 flex justify-start">
                {hasMultipleCameras && !cameraError && (
                  <button
                    type="button"
                    onClick={handleFlipCamera}
                    className="min-h-[44px] px-3 rounded-xl bg-stone-800 hover:bg-stone-700 text-white text-xs font-semibold inline-flex items-center gap-1.5"
                    aria-label={t.chatbot.cameraFlip}
                  >
                    <SwitchCamera className="w-4 h-4" />
                    <span>{t.chatbot.cameraFlip}</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                disabled={Boolean(cameraError) || isCameraStarting}
                onClick={handleCaptureFrame}
                className="min-h-[56px] px-6 rounded-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-stone-700 disabled:text-stone-400 text-white font-bold text-sm inline-flex items-center gap-2 shadow-lg"
                aria-label={t.chatbot.cameraCapture}
              >
                <Camera className="w-5 h-5" />
                <span>{t.chatbot.cameraCapture}</span>
              </button>

              <div className="w-24 flex justify-end">
                <button
                  type="button"
                  onClick={handleCloseCamera}
                  className="min-h-[44px] px-3 rounded-xl border border-stone-700 hover:bg-stone-800 text-stone-200 text-xs font-semibold"
                >
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
