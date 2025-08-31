import { useState, useEffect, useCallback } from 'react';

interface SpeechRecognitionHookProps {
  onTranscript: (text: string) => void;
  onError?: (errorMsg: string) => void;
}

export const useSpeechRecognition = ({ onTranscript, onError }: SpeechRecognitionHookProps) => {
  const [isActive, setIsActive] = useState(false);
  const [isAvailable, setIsAvailable] = useState(false);
  const [recognizer, setRecognizer] = useState<SpeechRecognition | null>(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsAvailable(true);
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const instance = new Recognition();
      
      instance.continuous = false;
      instance.interimResults = false;
      instance.lang = 'en-US';

      instance.onstart = () => setIsActive(true);
      instance.onend = () => setIsActive(false);

      instance.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        onTranscript(transcript);
      };

      instance.onerror = (event) => {
        setIsActive(false);
        onError?.(event.error);
      };

      setRecognizer(instance);
    } else {
      setIsAvailable(false);
    }
  }, [onTranscript, onError]);

  const activate = useCallback(() => {
    if (recognizer && !isActive) {
      recognizer.start();
    }
  }, [recognizer, isActive]);

  const deactivate = useCallback(() => {
    if (recognizer && isActive) {
      recognizer.stop();
    }
  }, [recognizer, isActive]);

  return {
    isActive,
    isAvailable,
    activate,
    deactivate
  };
};