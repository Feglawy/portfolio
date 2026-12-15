import { useEffect, useState } from "react";
import "../styles/TypingEffect.css"

interface Props {
  text: string;
  speed?: number;
}


export default function TypingEffect({ text, speed = 100 }: Props) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let index = 0;

    setDisplayText("");

    const interval = setInterval(() => {
      if (index < text.length) {
        index++;
        setDisplayText(text.slice(0, index));
      } else {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span className="typing-wrapper">
      <span className="typing">{displayText}</span>
      <span className="typing-placeholder" aria-hidden="true">
        {text}
      </span>
    </span>
  );
}
