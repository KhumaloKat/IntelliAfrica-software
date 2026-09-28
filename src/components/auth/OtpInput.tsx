"use client";

import { useRef } from "react";

type OtpInputProps = {
  name?: string;
  disabled?: boolean;
};

export function OtpInput({ name = "otp", disabled }: OtpInputProps) {
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const value = () => inputs.current.map((input) => input?.value ?? "").join("");

  const syncHidden = () => {
    const hidden = inputs.current[0]?.form?.elements.namedItem(name);
    if (hidden instanceof HTMLInputElement && hidden.type === "hidden") {
      hidden.value = value();
    }
  };

  const writeDigits = (digits: string, start = 0) => {
    const chars = digits.replace(/\D/g, "").slice(0, 6).split("");
    chars.forEach((char, index) => {
      const target = inputs.current[start + index];
      if (target) {
        target.value = char;
      }
    });
    syncHidden();
    const next = inputs.current[Math.min(start + chars.length, 5)];
    next?.focus();
  };

  return (
    <div className="otp-boxes" role="group" aria-label="6-digit verification code">
      <input type="hidden" name={name} />
      {Array.from({ length: 6 }, (_, index) => (
        <input
          key={index}
          ref={(node) => {
            inputs.current[index] = node;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          disabled={disabled}
          aria-label={`Digit ${index + 1}`}
          onChange={(event) => {
            const next = event.target.value.replace(/\D/g, "");
            event.target.value = next.slice(-1);
            syncHidden();
            if (next && index < 5) {
              inputs.current[index + 1]?.focus();
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !event.currentTarget.value && index > 0) {
              inputs.current[index - 1]?.focus();
            }
          }}
          onPaste={(event) => {
            event.preventDefault();
            writeDigits(event.clipboardData.getData("text"), 0);
          }}
        />
      ))}
    </div>
  );
}
