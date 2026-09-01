import { useState } from "react";

import { generateCaption } from "@/entities/generate-caption";
import { generateTranslation } from "@/http/generate-translation";
import { convertToAudio } from "@/http/convert-to-audio";

export type CaptionStatus = "idle" | "loading" | "result" | "error";

const URL_PATTERN = /^https?:\/\//i;

export function useCaptionGenerator() {
  const [status, setStatus] = useState<CaptionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState<string | null>(null);
  const [translatedCaption, setTranslatedCaption] = useState<string | null>(null);
  const [translated, setTranslated] = useState(false);

  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);

  function fail(message: string) {
    setStatus("error");
    setErrorMessage(message);
  }

  async function runCaptionGeneration(url: string) {
    setStatus("loading");

    const probe = new Image();

    probe.onload = async () => {
      setImageUrl(url);

      try {
        const response = await generateCaption(url);

        setCaption(response[0]["generated_text"]);
        setTranslatedCaption(null);
        setTranslated(false);
        setEditing(false);
        setAudioUrl(null);
        setStatus("result");
      } catch {
        fail("Couldn't generate a caption for that image — try again.");
      }
    };

    probe.onerror = () => {
      fail("Couldn't load that image — check the URL and try again.");
    };

    probe.src = url;
  }

  function submitUrl(rawUrl: string) {
    const url = rawUrl.trim();

    if (!url) {
      fail("Paste an image URL first.");
      return;
    }

    if (!URL_PATTERN.test(url)) {
      fail("That doesn't look like a valid URL.");
      return;
    }

    runCaptionGeneration(url);
  }

  function regenerate() {
    if (!imageUrl) {
      return;
    }

    runCaptionGeneration(imageUrl);
  }

  async function toggleTranslate() {
    if (!caption) {
      return;
    }

    if (translated) {
      setTranslated(false);
      return;
    }

    if (translatedCaption) {
      setTranslated(true);
      return;
    }

    try {
      const translation = await generateTranslation(caption);

      setTranslatedCaption(translation[0]["translation_text"]);
      setTranslated(true);
    } catch {
      fail("Couldn't translate that caption — try again.");
    }
  }

  function toggleEdit() {
    setEditing((current) => !current);
  }

  function updateCaptionText(text: string) {
    if (translated) {
      setTranslatedCaption(text);
    } else {
      setCaption(text);
    }
  }

  async function copy() {
    const text = translated ? translatedCaption : caption;

    if (!text) {
      return;
    }

    await navigator.clipboard.writeText(text);

    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  }

  async function listen() {
    const text = translated ? translatedCaption : caption;

    if (!text || isListening) {
      return;
    }

    setIsListening(true);

    try {
      const audioResponse = await convertToAudio(text);

      setAudioUrl("http://localhost:5000/" + audioResponse[0]["url"]);
    } catch {
      fail("Couldn't generate audio for that caption — try again.");
    } finally {
      setIsListening(false);
    }
  }

  return {
    status,
    errorMessage,
    imageUrl,
    caption: translated ? translatedCaption : caption,
    translated,
    editing,
    copied,
    audioUrl,
    isListening,
    submitUrl,
    regenerate,
    toggleTranslate,
    toggleEdit,
    updateCaptionText,
    copy,
    listen,
  };
}
