"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

/** The parts of the Web Speech API the composer uses; browsers ship it as `SpeechRecognition` or `webkitSpeechRecognition`. */
interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly [index: number]: { readonly transcript: string } | undefined;
}

interface SpeechRecognitionEventLike {
  readonly resultIndex: number;
  readonly results: {
    readonly length: number;
    readonly [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { readonly error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

const getRecognitionCtor = (): SpeechRecognitionCtor | null => {
  if (typeof window === "undefined") return null;
  const speechWindow = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition ?? null;
};

const subscribeNever = () => () => {};
const isSupportedOnClient = () => getRecognitionCtor() !== null;
const isSupportedOnServer = () => false;

export type SpeechDictationError = "denied" | "failed";

interface UseSpeechDictationOptions {
  lang: string;
  onText: (text: string) => void;
  onError: (error: SpeechDictationError) => void;
}

/**
 * Browser dictation for the chat composer: final phrases only, handed to `onText`.
 * Speech is recognised by the browser's own service; nothing goes through `bod-api`.
 */
export const useSpeechDictation = ({ lang, onText, onError }: UseSpeechDictationOptions) => {
  const supported = useSyncExternalStore(subscribeNever, isSupportedOnClient, isSupportedOnServer);
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const handlersRef = useRef({ onText, onError });

  useEffect(() => {
    handlersRef.current = { onText, onError };
  }, [onText, onError]);

  const start = useCallback(() => {
    const Recognition = getRecognitionCtor();
    if (!Recognition || recognitionRef.current) return;

    const recognition = new Recognition();
    recognition.lang = lang;
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      let text = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        if (result.isFinal) text += result[0]?.transcript ?? "";
      }
      const phrase = text.trim();
      if (phrase) handlersRef.current.onText(phrase);
    };
    recognition.onerror = (event) => {
      if (event.error === "aborted" || event.error === "no-speech") return;
      const denied = event.error === "not-allowed" || event.error === "service-not-allowed";
      handlersRef.current.onError(denied ? "denied" : "failed");
    };
    recognition.onend = () => {
      if (recognitionRef.current === recognition) recognitionRef.current = null;
      setListening(false);
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
    } catch {
      recognitionRef.current = null;
      handlersRef.current.onError("failed");
    }
  }, [lang]);

  /** Stops listening; the last phrase is still delivered. */
  const stop = useCallback(() => recognitionRef.current?.stop(), []);
  /** Stops listening and drops any phrase not delivered yet (used when the question is sent). */
  const cancel = useCallback(() => recognitionRef.current?.abort(), []);

  const toggle = useCallback(() => {
    if (recognitionRef.current) stop();
    else start();
  }, [start, stop]);

  useEffect(() => cancel, [cancel]);

  return { supported, listening, toggle, stop, cancel };
};
