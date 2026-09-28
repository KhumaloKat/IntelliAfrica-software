"use client";

import {
  Children,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type Breakpoints = Record<number, number>;

type TemplateCarouselProps = {
  className: string;
  children: ReactNode;
  breakpoints: Breakpoints;
  autoplay?: boolean;
  nav?: boolean;
  dots?: boolean;
  margin?: number;
};

function itemsForWidth(width: number, breakpoints: Breakpoints) {
  const keys = Object.keys(breakpoints)
    .map(Number)
    .sort((a, b) => a - b);
  let count = breakpoints[keys[0] ?? 0] ?? 1;
  for (const key of keys) {
    if (width >= key) {
      count = breakpoints[key];
    }
  }
  return count;
}

export function TemplateCarousel({
  className,
  children,
  breakpoints,
  autoplay = true,
  nav = true,
  dots = true,
  margin = 30,
}: TemplateCarouselProps) {
  const items = useMemo(() => Children.toArray(children), [children]);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(
    () => breakpoints[1000] ?? breakpoints[992] ?? 4,
  );
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const hoverRef = useRef(false);
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    lastX: 0,
    moved: false,
  });

  useEffect(() => {
    const node = viewportRef.current;
    if (!node) {
      return;
    }

    const update = () => {
      const nextWidth = node.clientWidth;
      setWidth(nextWidth);
      setVisible(itemsForWidth(nextWidth, breakpoints));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [breakpoints]);

  const maxIndex = Math.max(0, items.length - visible);
  const safeIndex = Math.min(index, maxIndex);

  const goTo = useCallback(
    (next: number) => {
      if (items.length === 0) {
        return;
      }
      const total = items.length;
      if (next < 0) {
        setIndex(Math.max(0, total - visible));
        return;
      }
      if (next > maxIndex) {
        setIndex(0);
        return;
      }
      setIndex(next);
    },
    [items.length, maxIndex, visible],
  );

  useEffect(() => {
    if (!autoplay || items.length <= visible) {
      return;
    }
    const timer = window.setInterval(() => {
      if (!hoverRef.current && !dragRef.current.active) {
        setIndex((current) => {
          const last = Math.max(0, items.length - visible);
          return current >= last ? 0 : current + 1;
        });
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoplay, items.length, visible]);

  const itemWidth = width > 0 ? (width - margin * (visible - 1)) / visible : 0;
  const step = itemWidth + margin;

  const endDrag = useCallback(
    (clientX: number) => {
      const drag = dragRef.current;
      if (!drag.active) {
        return;
      }
      const delta = clientX - drag.startX;
      drag.active = false;
      setDragging(false);
      setDragX(0);
      if (Math.abs(delta) > step / 4) {
        goTo(safeIndex + (delta < 0 ? 1 : -1));
      }
    },
    [goTo, safeIndex, step],
  );

  const trackStyle = {
    display: "flex",
    cursor: dragging ? "grabbing" : "grab",
    transform: `translate3d(${-safeIndex * step + dragX}px, 0, 0)`,
    transition: dragging ? "none" : "transform 400ms ease",
    touchAction: "pan-y",
    userSelect: dragging ? "none" : undefined,
  } as const;

  const pageCount = Math.max(1, items.length - visible + 1);

  return (
    <div
      className={`${className} owl-carousel owl-theme owl-loaded`}
      onMouseEnter={() => {
        hoverRef.current = true;
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
      }}
    >
      <div
        className="owl-stage-outer"
        ref={viewportRef}
        onPointerDown={(event) => {
          if (event.button !== 0) {
            return;
          }
          dragRef.current = {
            active: true,
            pointerId: event.pointerId,
            startX: event.clientX,
            lastX: event.clientX,
            moved: false,
          };
          setDragging(true);
          viewportRef.current?.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          if (!drag.active || event.pointerId !== drag.pointerId) {
            return;
          }
          const delta = event.clientX - drag.startX;
          if (Math.abs(delta) > 6) {
            drag.moved = true;
          }
          drag.lastX = event.clientX;
          setDragX(delta);
        }}
        onPointerUp={(event) => {
          endDrag(event.clientX);
        }}
        onPointerCancel={(event) => {
          endDrag(event.clientX);
        }}
        onClickCapture={(event) => {
          if (dragRef.current.moved) {
            event.preventDefault();
            event.stopPropagation();
            dragRef.current.moved = false;
          }
        }}
      >
        <div className="owl-stage" style={trackStyle}>
          {items.map((child, itemIndex) => (
            <div
              className="owl-item"
              key={itemIndex}
              style={{
                width: itemWidth ? `${itemWidth}px` : undefined,
                marginRight: `${margin}px`,
                flex: "0 0 auto",
              }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>
      {nav ? (
        <div className="owl-nav">
          <button
            type="button"
            className="owl-prev"
            aria-label="Previous"
            onClick={() => goTo(safeIndex - 1)}
          >
            <span>‹</span>
          </button>
          <button
            type="button"
            className="owl-next"
            aria-label="Next"
            onClick={() => goTo(safeIndex + 1)}
          >
            <span>›</span>
          </button>
        </div>
      ) : null}
      {dots ? (
        <div className="owl-dots">
          {Array.from({ length: pageCount }).map((_, dotIndex) => (
            <button
              type="button"
              className={`owl-dot${dotIndex === safeIndex ? " active" : ""}`}
              key={dotIndex}
              aria-label={`Go to slide ${dotIndex + 1}`}
              onClick={() => setIndex(dotIndex)}
            >
              <span></span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
