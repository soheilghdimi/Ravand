"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

type SpeechAlternative = { transcript: string };
type SpeechResult = { 0: SpeechAlternative };
type SpeechEvent = { results: ArrayLike<SpeechResult> };
type SpeechErrorEvent = { error: string };
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechEvent) => void) | null;
  onerror: ((event: SpeechErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type SpeechWindow = Window & {
  SpeechRecognition?: new () => Recognition;
  webkitSpeechRecognition?: new () => Recognition;
};

type Props = {
  onApply: (transcript: string) => void;
};

export function VoiceInput({ onApply }: Props) {
  const recognitionRef = useRef<Recognition | null>(null);
  const [transcript, setTranscript] = useState("");
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => () => {
    if (recognitionRef.current) {
      recognitionRef.current.onend = null;
      recognitionRef.current.onerror = null;
      try {
        recognitionRef.current.stop();
      } catch {
        // Recognition may already have stopped in the browser.
      }
      recognitionRef.current = null;
    }
  }, []);

  function start() {
    const speechWindow = window as SpeechWindow;
    const SpeechRecognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMessage("تشخیص گفتار در این مرورگر پشتیبانی نمی‌شود. از Chrome استفاده کنید یا دستی ثبت کنید.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "fa-IR";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      setTranscript(Array.from(event.results, (result) => result[0].transcript).join(" ").trim());
    };
    recognition.onerror = (event) => {
      setMessage(`خطا در دریافت صدا: ${event.error}`);
      setListening(false);
      recognitionRef.current = null;
    };
    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    setTranscript("");
    setMessage("در حال شنیدن... بین هر خدمت کمی مکث کنید.");
    setListening(true);
    try {
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setListening(false);
      setMessage("شروع ضبط صدا ممکن نشد. دوباره تلاش کنید.");
    }
  }

  function stop() {
    try {
      recognitionRef.current?.stop();
      setMessage("صدا دریافت شد. متن را بررسی و سپس تبدیل کنید.");
    } catch {
      setMessage("توقف ضبط صدا با مشکل مواجه شد. دوباره تلاش کنید.");
    } finally {
      setListening(false);
    }
  }

  return (
    <Card>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <b className="text-sm">ثبت با ویس</b>
            <p className="mt-1 text-xs text-slate-500">چند خدمت را پشت سر هم بیان کنید.</p>
          </div>
          <Button size="sm" variant={listening ? "outline" : "primary"} onClick={listening ? stop : start}>
            {listening ? <><MicOff size={15} /> توقف ضبط</> : <><Mic size={15} /> شروع ضبط</>}
          </Button>
        </div>
        {message ? <p role="status" aria-live="polite" className="text-xs text-slate-500">{message}</p> : null}
        {transcript ? (
          <>
            <p className="rounded-xl bg-[var(--surface-soft)] p-3 text-xs leading-6">{transcript}</p>
            <div className="flex justify-end">
              <Button size="sm" onClick={() => { onApply(transcript); setTranscript(""); setMessage(""); }}>تبدیل به فهرست و ویرایش</Button>
            </div>
          </>
        ) : null}
      </CardContent>
    </Card>
  );
}
