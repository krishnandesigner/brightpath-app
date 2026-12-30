import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { AI_TUTOR_QUICK_PROMPTS, getTutorResponse } from '../data/syllabusData';
import type { PublishedChapterRecord } from '../services/apiClient';
import type { ChatMessage, StudentState } from '../types/domain';
import {
  isSpeechRecognitionSupported,
  playNaturalSpeech,
  startVoiceRecognition,
  stopSpeaking,
} from '../utils/speech';

interface AiTutorViewProps {
  student: StudentState;
  extraDbChapters?: PublishedChapterRecord[];
  onBack: () => void;
}

export function AiTutorView({
  student,
  extraDbChapters = [],
  onBack,
}: AiTutorViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      topicTag: `Class ${student.classLevel} Buddy`,
      timestamp: 'Now',
      text: `Hi ${student.name}! I'm your BrightPath AI Tutor. Ask me anything about your ICSE lessons by typing or tapping the microphone button!`,
    },
  ]);
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const stopListenRef = useRef<(() => void) | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    return () => {
      stopListenRef.current?.();
      stopSpeaking();
    };
  }, []);

  const sendQuestion = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const studentMsg: ChatMessage = {
      id: `s-${Date.now()}`,
      role: 'student',
      text: trimmed,
      timestamp: 'Now',
    };

    // Search uploaded DB chapters first when they match the student's question
    const qLower = trimmed.toLowerCase();
    const matchedDb = extraDbChapters.find((ch) => {
      const hay = `${ch.title} ${ch.subtitle} ${ch.subjectName} ${ch.storyText} ${(ch.wordMeanings ?? []).map((w) => `${w.term} ${w.meaning}`).join(' ')}`.toLowerCase();
      return (
        hay.includes(qLower) ||
        qLower
          .split(/\s+/)
          .filter((w) => w.length >= 4)
          .some((w) => hay.includes(w))
      );
    });

    const reply = matchedDb
      ? {
          topicTag: `${matchedDb.subjectName} · Ch ${matchedDb.chapterNumber}`,
          text:
            matchedDb.storyText.slice(0, 320) ||
            (matchedDb.wordMeanings && matchedDb.wordMeanings.length > 0
              ? `Key words from "${matchedDb.title}": ${matchedDb.wordMeanings.slice(0, 4).map((w) => `${w.term} = ${w.meaning}`).join('; ')}.`
              : `"${matchedDb.title}" is available inside Learn for ${matchedDb.subjectName}!`),
        }
      : getTutorResponse(trimmed, student.classLevel);
    const assistantMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      role: 'assistant',
      text: reply.text,
      topicTag: reply.topicTag,
      timestamp: 'Now',
    };

    setMessages((prev) => [...prev, studentMsg, assistantMsg]);
    setInput('');
  };

  const handleVoiceToggle = () => {
    if (listening) {
      stopListenRef.current?.();
      setListening(false);
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      sendQuestion('Who is Bhasmasura?');
      return;
    }

    setListening(true);
    stopListenRef.current = startVoiceRecognition(
      (transcript) => {
        setListening(false);
        sendQuestion(transcript);
      },
      () => setListening(false)
    );
  };

  return (
    <div className="mx-auto flex h-[100dvh] w-full max-w-3xl flex-col px-4 pt-safe pb-[84px] sm:px-6 md:pt-6">
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] hover:bg-[#E8EEF5]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1EFFA] p-1">
              <img
                src="/images/tile-ai-tutor.png"
                alt="AI Tutor"
                className="h-full w-full object-contain tile-artwork"
              />
            </div>
            <div>
              <h1 className="font-display text-lg font-extrabold leading-tight text-[#1F2937]">
                BrightPath AI Tutor
              </h1>
              <p className="text-[11px] font-semibold text-[#695FB8]">
                Voice & Text · Age-Appropriate ICSE Helper
              </p>
            </div>
          </div>
        </div>

        <span className="hidden rounded-full bg-[#F1EFFA] px-2.5 py-1 text-[10px] font-bold text-[#695FB8] sm:inline-flex items-center gap-1">
          <Sparkles className="h-3 w-3" /> Prototype Mode
        </span>
      </div>

      {/* Messages area */}
      <div className="flex-1 space-y-3 overflow-y-auto py-3 pr-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'student' ? 'justify-end' : 'justify-start'} animate-fade-up`}
          >
            <div
              className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[78%] ${
                msg.role === 'student'
                  ? 'rounded-br-md bg-[#3B7FA6] text-white'
                  : 'rounded-bl-md border border-[#E9E6F7] bg-[#F6F5FC] text-[#2D3748]'
              }`}
            >
              {msg.topicTag && (
                <div className="mb-1 flex items-center justify-between gap-3">
                  <span className="text-[10px] font-extrabold tracking-wider text-[#695FB8] uppercase">
                    {msg.topicTag}
                  </span>
                  <button
                    type="button"
                    onClick={() => playNaturalSpeech(msg.text)}
                    aria-label="Read answer aloud"
                    className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#695FB8] shadow-sm hover:bg-[#ECE9FA]"
                  >
                    <Volume2 className="h-3 w-3" /> Listen
                  </button>
                </div>
              )}
              <p className="font-medium">{msg.text}</p>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Quick ask chips */}
      <div className="flex shrink-0 gap-1.5 overflow-x-auto py-2">
        {AI_TUTOR_QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendQuestion(prompt)}
            className="shrink-0 rounded-full border border-[#E1DCF4] bg-[#F6F5FC] px-3 py-1.5 text-[11px] font-bold text-[#5A519F] transition hover:bg-[#ECE9FA] active:scale-95"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input composer with Voice Mic */}
      <div className="shrink-0 flex items-center gap-2 rounded-2xl border border-[#E5EAF0] bg-white p-2 shadow-[0_6px_20px_rgba(31,41,55,0.06)]">
        <button
          type="button"
          onClick={handleVoiceToggle}
          aria-label={listening ? 'Stop voice input' : 'Ask using voice'}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition active:scale-95 ${
            listening
              ? 'bg-[#D44F47] text-white animate-pulse'
              : 'bg-[#F1EFFA] text-[#695FB8] hover:bg-[#E4E0F6]'
          }`}
        >
          {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </button>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') sendQuestion(input);
          }}
          placeholder={listening ? 'Listening to your voice...' : 'Ask a question...'}
          className="flex-1 bg-transparent px-1 text-sm font-medium text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none"
        />

        <button
          type="button"
          onClick={() => sendQuestion(input)}
          aria-label="Send question"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#3B7FA6] text-white transition hover:bg-[#2F6A8C] active:scale-95"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
