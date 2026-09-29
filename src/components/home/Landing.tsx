"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CloudScene } from "@/components/home/CloudScene";
import { CoursesCarousel } from "@/components/home/CoursesCarousel";
import { applications, focusAreas } from "@/lib/data";
import type { Course } from "@/lib/courses";

const platforms = [
  {
    href: "/platforms/aws",
    title: "AWS",
    copy: "Accounts, architecture, and delivery on Amazon Web Services.",
    image: "/images/platforms/aws.webp",
  },
  {
    href: "/platforms/azure",
    title: "Microsoft Azure",
    copy: "Subscriptions, administration, architecture, and AI services.",
    image: "/images/platforms/azure.webp",
  },
  {
    href: "/platforms/google-cloud",
    title: "Google Cloud",
    copy: "Projects, infrastructure, and data and AI workloads.",
    image: "/images/platforms/google-cloud.webp",
  },
];

const focusImages: Record<string, string> = {
  cloud: "/images/landing/cloud-platforms.webp",
  ai: "/images/landing/ai-and-data.webp",
  delivery: "/images/landing/devops.webp",
  security: "/images/landing/security.webp",
};

type LandingProps = {
  courses: Course[];
};

export function Landing({ courses }: LandingProps) {
  const [areaSlug, setAreaSlug] = useState(applications[0].slug);
  const [focusId, setFocusId] = useState(focusAreas[0].id);
  const area = applications.find((item) => item.slug === areaSlug) ?? applications[0];
  const focus = focusAreas.find((item) => item.id === focusId) ?? focusAreas[0];

  return (
    <div className="cy-page">
      <section className="cy-hero" id="top">
        <div className="container cy-hero-grid">
          <div>
            <p className="cy-kicker">Cloud · Artificial intelligence · Data · DevOps</p>
            <h1>Professional Cloud &amp; AI training</h1>
            <p>
              Intelliafrica Cloud &amp; AI teaches cloud platforms, machine learning, data,
              automation, and secure operations. AWS, Microsoft Azure, and Google Cloud are
              technologies in the courses, not a claim of official partnership.
            </p>
            <div className="cy-actions">
              <Link className="cy-btn" href="/courses">
                Explore courses
              </Link>
              <a className="cy-btn cy-btn-ghost" href="#training">
                Discover training areas
              </a>
            </div>
          </div>
          <div className="cy-visual">
            <CloudScene />
          </div>
        </div>
      </section>

      <section className="cy-band">
        <div className="container">
          <div className="cy-band-head">
            <div>
              <p className="cy-kicker">Platforms</p>
              <h2>Train on the cloud platforms teams use</h2>
            </div>
            <Link className="cy-btn" href="/platforms">
              See all
            </Link>
          </div>
          <div className="cy-platform-row">
            {platforms.map((platform) => (
              <Link key={platform.href} href={platform.href}>
                <Image src={platform.image} alt="" width={640} height={360} />
                <strong>{platform.title}</strong>
                <span>{platform.copy}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cy-section" id="training">
        <div className="container">
          <p className="cy-kicker">Training areas</p>
          <h2>Every part of the catalogue, in one place</h2>
          <div className="cy-tabs" role="tablist" aria-label="Training areas">
            {applications.map((item) => (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={item.slug === area.slug}
                className={item.slug === area.slug ? "is-active" : undefined}
                onClick={() => setAreaSlug(item.slug)}
              >
                {item.title}
              </button>
            ))}
          </div>
          <article className="cy-area" key={area.slug}>
            <Image src={area.image} alt="" width={960} height={640} />
            <div>
              <p className="cy-kicker">{area.category}</p>
              <h3>{area.title}</h3>
              <p>{area.shortDescription}</p>
              <Link href="/courses">Explore courses</Link>
            </div>
          </article>
        </div>
      </section>

      <section className="cy-section cy-section-soft">
        <div className="container">
          <p className="cy-kicker">What the training covers</p>
          <h2>Choose a focus and read what is taught</h2>
          <div className="cy-focus-row">
            {focusAreas.map((item) => (
              <button
                key={item.id}
                type="button"
                className={item.id === focus.id ? "is-active" : undefined}
                onClick={() => setFocusId(item.id)}
              >
                <Image src={focusImages[item.id]} alt="" width={480} height={280} />
                <strong>{item.title}</strong>
                <span>{item.summary}</span>
              </button>
            ))}
          </div>
          <div className="cy-focus-detail" key={focus.id}>
            <Image src={focusImages[focus.id]} alt="" width={960} height={540} />
            <div>
              <h3>{focus.title}</h3>
              <p>{focus.detail}</p>
              <ul>
                {focus.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CoursesCarousel courses={courses} />
    </div>
  );
}
