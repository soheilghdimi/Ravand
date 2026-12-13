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
  const [isSafari, setIsSafari] = useState(false);

  useEffect(() => {
    const userAgent = window.navigator.userAgent;
    const isSafariBrowser =
      /Safari/i.test(userAgent) &&
      !/(Chrome|Chromium|CriOS|Edg|OPR|Opera|FxiOS|Firefox)/i.test(userAgent);

    setIsSafari(isSafariBrowser);
  }, []);

  function start() {
    if (isSafari) {
      setMessage(
        "در حال حاضر ثبت صوتی در Safari پشتیبانی نمی‌شود. برای استفاده از ویس، لطفاً از Chrome استفاده کنید. ثبت دستی همچنان در دسترس است.",
      );
      return;
    }

    const speechWindow = window as SpeechWindow;
    const SpeechRecognition =
      speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMessage(
        "تشخیص گفتار در این مرورگر پشتیبانی نمی‌شود. از Chrome استفاده کنید یا دستی ثبت کنید.",
      );
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "fa-IR";
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (event) => {
      setTranscript(
        Array.from(event.results, (result) => result[0].transcript)
          .join(" ")
          .trim(),
      );
    };
    recognition.onerror = (event) => {
      setMessage(`خطا در دریافت صدا: ${event.error}`);
      setListening(false);
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    setTranscript("");
    setMessage("در حال شنیدن... بین هر خدمت کمی مکث کنید.");
    setListening(true);
    try {
      recognition.start();
    } catch {
      setListening(false);
      setMessage("شروع ضبط صدا ممکن نشد. دوباره تلاش کنید.");
    }
  }

  function stop() {
    recognitionRef.current?.stop();
    setListening(false);
    setMessage("صدا دریافت شد. متن را بررسی و سپس تبدیل کنید.");
  }

  return (
    <Card>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <b className="text-sm">ثبت با ویس</b>
            <p className="mt-1 text-xs text-slate-500">
              چند خدمت را پشت سر هم بیان کنید.
            </p>
          </div>
          {isSafari ? (
            <span
              className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800"
              role="status"
            >
              ثبت صوتی در Safari فعلاً در دسترس نیست
            </span>
          ) : (
            <Button
              size="sm"
              variant={listening ? "outline" : "primary"}
              onClick={listening ? stop : start}
            >
              {listening ? (
                <>
                  <MicOff size={15} /> توقف ضبط
                </>
              ) : (
                <>
                  <Mic size={15} /> شروع ضبط
                </>
              )}
            </Button>
          )}
        </div>
        {isSafari ? (
          <p
            className="rounded-xl bg-amber-50 p-3 text-xs leading-6 text-amber-800"
            role="status"
          >
            در حال حاضر امکان ثبت خدمات با ویس در Safari وجود ندارد. برای
            استفاده از این قابلیت، روند را با مرورگر Chrome باز کنید. می‌توانید
            خدمات را مثل همیشه به‌صورت دستی ثبت کنید.
          </p>
        ) : message ? (
          <p className="text-xs text-slate-500">{message}</p>
        ) : null}
        {transcript ? (
          <>
            <p className="rounded-xl bg-muted p-3 text-xs leading-6">
              {transcript}
            </p>
            <div className="flex justify-end">
              <Button size="sm" onClick={() => onApply(transcript)}>
                تبدیل به فهرست و ویرایش
              </Button>
            </div>
          </>
        ) : null}
      </CardContent>
    </Card>
  );
}
