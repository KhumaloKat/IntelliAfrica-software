"use client";

import { useRef, useState, type ReactNode } from "react";

export type AccordionItem = {
  id: string;
  title: string;
  content: ReactNode;
  last?: boolean;
};

type AccordionProps = {
  items: AccordionItem[];
};

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState(items[0]?.id ?? "");
  const bodies = useRef<Record<string, HTMLDivElement | null>>({});

  return (
    <div className="accordions is-first-expanded">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <article
            className={`accordion${item.last ? " last-accordion" : ""}`}
            key={item.id}
          >
            <div
              className={`accordion-head${isOpen ? " is-open" : ""}`}
              role="button"
              tabIndex={0}
              aria-expanded={isOpen}
              onClick={() =>
                setOpenId((current) => (current === item.id ? "" : item.id))
              }
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setOpenId((current) => (current === item.id ? "" : item.id));
                }
              }}
            >
              <span>{item.title}</span>
              <span className="icon">
                <i className="icon fa fa-chevron-right"></i>
              </span>
            </div>
            <div
              className={`accordion-body${isOpen ? " is-open" : ""}`}
              hidden={!isOpen}
              ref={(node) => {
                bodies.current[item.id] = node;
              }}
            >
              <div className="content">{item.content}</div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
