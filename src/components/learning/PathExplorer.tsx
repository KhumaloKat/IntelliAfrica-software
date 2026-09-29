"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";

type PathCourse = {
  slug: string;
  title: string;
  shortDescription: string;
  published: boolean;
  level: string;
  platform: string;
};

export type ExplorerPath = {
  slug: string;
  title: string;
  summary: string;
  skills: string[];
  progression?: string[];
  courses: { course: PathCourse }[];
};

function words(value: string) {
  return value
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 3);
}

const STOP_WORDS = new Set(["cloud", "data", "learning", "engineer", "systems", "design", "practice"]);

const SKILL_IMAGES: Record<string, string> = {
  "Cloud infrastructure": "/images/cloud/courses/cloud-infrastructure-fundamentals.jpg",
  Identity: "/images/cloud/courses/identity-and-access-management.jpg",
  Networking: "/images/cloud/courses/google-cloud-infrastructure.jpg",
  Automation: "/images/cloud/courses/cloud-automation.jpg",
  Architecture: "/images/cloud/courses/cloud-architecture-fundamentals.jpg",
  "Trade-offs": "/images/cloud/courses/aws-cloud-architecture.jpg",
  "Security boundaries": "/images/cloud/courses/cloud-security-fundamentals.jpg",
  "Platform design": "/images/cloud/courses/azure-architecture.jpg",
  "CI/CD": "/images/cloud/courses/cicd.jpg",
  "Infrastructure as code": "/images/cloud/courses/infrastructure-as-code.jpg",
  Containers: "/images/cloud/courses/containerization.jpg",
  "AI systems": "/images/cloud/courses/artificial-intelligence-fundamentals.jpg",
  Evaluation: "/images/cloud/courses/machine-learning-fundamentals.jpg",
  APIs: "/images/cloud/courses/ai-engineering.jpg",
  "Cloud hosting": "/images/cloud/courses/ai-applications-in-the-cloud.jpg",
  Pipelines: "/images/cloud/courses/data-pipelines.jpg",
  Databases: "/images/cloud/courses/cloud-databases.jpg",
  "Data quality": "/images/cloud/courses/data-engineering.jpg",
  "Analytics platforms": "/images/cloud/courses/big-data-and-cloud-analytics.jpg",
  "Machine learning": "/images/cloud/courses/machine-learning-fundamentals.jpg",
  "Computer vision": "/images/cloud/courses/computer-vision.jpg",
  Deployment: "/images/cloud/courses/devops-fundamentals.jpg",
  "Secure design": "/images/cloud/courses/secure-cloud-architecture.jpg",
  Logging: "/images/cloud/courses/cloud-security-operations.jpg",
  Operations: "/images/cloud/courses/cloud-security-operations.jpg",
  "Solution design": "/images/cloud/courses/aws-solutions-architecture.jpg",
  "AWS or Azure depth": "/images/cloud/courses/aws-cloud-fundamentals.jpg",
  Communication: "/images/cloud/courses/azure-cloud-administration.jpg",
  Administration: "/images/cloud/courses/azure-cloud-administration.jpg",
  Access: "/images/cloud/courses/identity-and-access-management.jpg",
  Monitoring: "/images/cloud/courses/data-analytics.jpg",
  "Cost visibility": "/images/cloud/courses/finops-fundamentals.jpg",
  Allocation: "/images/cloud/courses/cloud-cost-management.jpg",
  Optimisation: "/images/cloud/courses/cloud-cost-optimization.jpg",
  "Stakeholder communication": "/images/cloud/courses/azure-cloud-administration.jpg",
};

function skillImage(skill: string) {
  return SKILL_IMAGES[skill] ?? "/images/cloud/courses/cloud-computing-fundamentals.jpg";
}

function coursesForSkill(skill: string, courses: PathCourse[], claimed: Set<string>) {
  const keys = words(skill).filter((word) => !STOP_WORDS.has(word));
  return courses
    .filter((course) => {
      if (claimed.has(course.slug) || keys.length === 0) {
        return false;
      }
      return keys.some((key) => course.title.toLowerCase().includes(key));
    })
    .slice(0, 2);
}

function assignCourses(skills: string[], courses: PathCourse[]) {
  const claimed = new Set<string>();
  const buckets = skills.map((skill) => {
    const matched = coursesForSkill(skill, courses, claimed);
    matched.forEach((course) => claimed.add(course.slug));
    return matched;
  });
  const leftover = courses.filter((course) => !claimed.has(course.slug));
  leftover.forEach((course) => {
    const target = buckets.reduce(
      (smallest, bucket, index) => (bucket.length < buckets[smallest].length ? index : smallest),
      0,
    );
    buckets[target]?.push(course);
  });
  return buckets;
}

type Point = { x: number; y: number };

type Route = {
  points: Point[];
  cum: number[];
  arrivals: number[];
};

function pointAlong(route: Route, distance: number) {
  const { points, cum } = route;
  const last = points.length - 1;
  if (last < 1) {
    return points[0] ?? { x: 0, y: 0 };
  }
  const traveled = Math.max(0, Math.min(distance, cum[last] ?? 0));
  for (let index = 1; index < points.length; index += 1) {
    const end = cum[index] ?? 0;
    if (traveled <= end) {
      const start = cum[index - 1] ?? 0;
      const span = end - start || 1;
      const t = (traveled - start) / span;
      const from = points[index - 1];
      const to = points[index];
      return {
        x: from.x + (to.x - from.x) * t,
        y: from.y + (to.y - from.y) * t,
      };
    }
  }
  return points[last];
}

export function PathExplorer({ paths, children }: { paths: ExplorerPath[]; children?: ReactNode }) {
  const [slug, setSlug] = useState(paths[0]?.slug ?? "");
  const [autoSkill, setAutoSkill] = useState<number | null>(null);
  const [hoverSkill, setHoverSkill] = useState<number | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const skillRefs = useRef<(HTMLElement | null)[]>([]);
  const baseRef = useRef<SVGPathElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGCircleElement>(null);
  const routeRef = useRef<Route | null>(null);
  const pausedRef = useRef(false);
  const reducedRef = useRef(false);
  const distanceRef = useRef(0);

  useEffect(() => {
    const applyHash = () => {
      const id = window.location.hash.replace("#", "");
      if (paths.some((path) => path.slug === id)) {
        setSlug(id);
      }
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, [paths]);

  const path = paths.find((item) => item.slug === slug) ?? paths[0];
  const courses = useMemo(
    () =>
      (path?.courses ?? [])
        .map((item) => item.course)
        .filter((course) => course.published),
    [path],
  );
  const groups = useMemo(
    () => (path ? assignCourses(path.skills, courses) : []),
    [path, courses],
  );

  const choose = (next: string) => {
    setSlug(next);
    setAutoSkill(null);
    setHoverSkill(null);
    pausedRef.current = false;
    distanceRef.current = 0;
    window.history.replaceState(null, "", `#${next}`);
  };

  const shownSkill = hoverSkill ?? autoSkill;

  useLayoutEffect(() => {
    if (!path) {
      return;
    }
    const board = boardRef.current;
    const role = roleRef.current;
    if (!board || !role) {
      return;
    }

    const measure = () => {
      const boardBox = board.getBoundingClientRect();
      const anchor = (element: HTMLElement, edge: "top" | "bottom"): Point => {
        const box = element.getBoundingClientRect();
        return {
          x: box.left - boardBox.left + box.width / 2,
          y: edge === "bottom" ? box.bottom - boardBox.top : box.top - boardBox.top,
        };
      };

      const points: Point[] = [anchor(role, "bottom")];
      const arrivals: number[] = [];
      path.skills.forEach((_, index) => {
        const element = skillRefs.current[index];
        if (!element) {
          return;
        }
        const from = points[points.length - 1];
        const to = anchor(element, "top");
        const midY = from.y + (to.y - from.y) / 2;
        points.push({ x: from.x, y: midY }, { x: to.x, y: midY }, to);
        let length = 0;
        for (let step = 1; step < points.length; step += 1) {
          length += Math.hypot(points[step].x - points[step - 1].x, points[step].y - points[step - 1].y);
        }
        arrivals.push(length);
      });

      const cum = [0];
      for (let step = 1; step < points.length; step += 1) {
        cum.push(
          (cum[step - 1] ?? 0) +
            Math.hypot(points[step].x - points[step - 1].x, points[step].y - points[step - 1].y),
        );
      }

      const route = { points, cum, arrivals };
      routeRef.current = route;
      const d = points
        .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
        .join(" ");
      const total = cum[cum.length - 1] ?? 0;
      const traveled = Math.min(distanceRef.current, total);
      baseRef.current?.setAttribute("d", d);
      fillRef.current?.setAttribute("d", d);
      fillRef.current?.setAttribute("stroke-dasharray", `${total} ${total}`);
      fillRef.current?.setAttribute("stroke-dashoffset", `${total - traveled}`);
      const spot = pointAlong(route, traveled);
      dotRef.current?.setAttribute("cx", `${spot.x}`);
      dotRef.current?.setAttribute("cy", `${spot.y}`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(board);
    return () => observer.disconnect();
  }, [path]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedRef.current = media.matches;
    const onChange = () => {
      reducedRef.current = media.matches;
    };
    media.addEventListener("change", onChange);

    let frame = 0;
    let last = performance.now();
    let traveled = 0;
    distanceRef.current = 0;
    let currentSkill = -1;

    const tick = (now: number) => {
      const route = routeRef.current;
      const total = route?.cum[route.cum.length - 1] ?? 0;
      const delta = now - last;
      last = now;
      if (route && total > 0 && !pausedRef.current && !reducedRef.current) {
        traveled += (delta / 1000) * 120;
        distanceRef.current = traveled;
        if (traveled >= total) {
          traveled = 0;
          currentSkill = -1;
          setAutoSkill(null);
        }
        const spot = pointAlong(route, traveled);
        dotRef.current?.setAttribute("cx", `${spot.x}`);
        dotRef.current?.setAttribute("cy", `${spot.y}`);
        fillRef.current?.setAttribute("stroke-dashoffset", `${total - traveled}`);
        let reached = -1;
        route.arrivals.forEach((arrival, index) => {
          if (traveled >= arrival - 2) {
            reached = index;
          }
        });
        if (reached !== currentSkill) {
          currentSkill = reached;
          setAutoSkill(reached >= 0 ? reached : null);
        }
      }
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      media.removeEventListener("change", onChange);
      window.cancelAnimationFrame(frame);
    };
  }, [path?.slug]);

  if (!path) {
    return null;
  }

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Learning paths</h6>
              <h2>Choose a role, then follow the courses</h2>
              <label className="path-role-picker">
                <span className="visually-hidden">Career role</span>
                <select value={path.slug} onChange={(event) => choose(event.target.value)}>
                  {paths.map((item) => (
                    <option key={item.slug} value={item.slug}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page">
        <div className="container path-flow-wrap" id={path.slug}>
          <div className="path-flow" ref={boardRef}>
            <svg className="path-wires" aria-hidden="true">
              <path ref={baseRef} className="path-wire" />
              <path ref={fillRef} className="path-wire-fill" />
              <circle ref={dotRef} className="path-dot" r="6" />
            </svg>
            <div className="path-node path-node-role" ref={roleRef}>
              {path.title}
            </div>
            {path.skills.map((skill, index) => {
              const related = groups[index] ?? [];
              const open = shownSkill === index;
              return (
                <article
                  key={skill}
                  ref={(element) => {
                    skillRefs.current[index] = element;
                  }}
                  className={`path-node path-node-skill${index % 2 === 0 ? " is-outline is-left" : " is-solid is-right"}${open ? " is-open" : ""}`}
                  tabIndex={0}
                  onMouseEnter={() => {
                    pausedRef.current = true;
                    setHoverSkill(index);
                  }}
                  onMouseLeave={() => {
                    pausedRef.current = false;
                    setHoverSkill(null);
                  }}
                  onFocus={() => {
                    pausedRef.current = true;
                    setHoverSkill(index);
                  }}
                  onBlur={() => {
                    pausedRef.current = false;
                    setHoverSkill(null);
                  }}
                  onClick={(event) => {
                    event.stopPropagation();
                    if (window.matchMedia("(hover: none)").matches) {
                      const pinning = hoverSkill !== index;
                      pausedRef.current = pinning;
                      setHoverSkill(pinning ? index : null);
                    }
                  }}
                >
                  <h3>{skill}</h3>
                  <div className="path-pop" role="tooltip">
                    <div className="path-pop-head">
                      <img className="path-pop-avatar" src={skillImage(skill)} alt="" />
                      <div>
                        <p className="path-pop-kicker">Skill</p>
                        <h4>{skill}</h4>
                      </div>
                    </div>
                    <p>Courses on this path that build {skill.toLowerCase()}.</p>
                    {related.length > 0 ? (
                      <ul>
                        {related.map((course) => (
                          <li key={course.slug}>
                            <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                            <span>
                              {course.platform}
                              {course.level ? ` · ${course.level}` : ""}
                            </span>
                            <small>{course.shortDescription}</small>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>No separate course is grouped with this skill yet.</p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          <article className="path-detail">
            <p className="path-detail-kicker">Career role</p>
            <h2>{path.title}</h2>
            <p>{path.summary}</p>
            <h3>Skills</h3>
            <ul className="path-pills">
              {path.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            {path.progression && path.progression.length > 0 ? (
              <>
                <h3>Progression</h3>
                <ul className="path-pills path-pills-solid">
                  {path.progression.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </>
            ) : null}
            <h3>Recommended courses</h3>
            <ul className="path-courses">
              {courses.map((course) => (
                <li key={course.slug}>
                  <Link href={`/courses/${course.slug}`}>{course.title}</Link>
                  <span>
                    {course.platform}
                    {course.level ? ` · ${course.level}` : ""}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>
        {children}
      </section>
    </>
  );
}
