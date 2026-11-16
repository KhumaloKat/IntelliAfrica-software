"use client";

import {
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "up" | "left" | "right" | "fade";
  once?: boolean;
  as?: ElementType;
  id?: string;
  style?: CSSProperties;
};

function isInView(node: HTMLElement) {
  const rect = node.getBoundingClientRect();
  const viewport = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < viewport * 0.92 && rect.bottom > viewport * 0.08;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
  once = false,
  as: Tag = "div",
  id,
  style,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    setVisible(isInView(node));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.disconnect();
          return;
        }
        if (!once) {
          setVisible(false);
        }
      },
      { threshold: [0, 0.18, 0.35], rootMargin: "0px 0px -10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  return (
    <Tag
      ref={ref}
      id={id}
      className={`ia-reveal ia-reveal-${from}${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      style={{ ...style, transitionDelay: visible ? `${delay}ms` : "0ms" }}
      suppressHydrationWarning
    >
      {children}
    </Tag>
  );
}
