"use client";

import { useMemo, useState } from "react";
import type { Course } from "@/lib/data";
import { CourseGridCard } from "@/components/courses/CourseGridCard";
import { Reveal } from "@/components/ui/Reveal";

type CourseCatalogueProps = {
  courses: Course[];
  categories: string[];
  initialQuery?: string;
  initialPlatform?: string;
  initialCategory?: string;
};

export function CourseCatalogue({
  courses,
  categories,
  initialQuery = "",
  initialPlatform = "",
  initialCategory = "",
}: CourseCatalogueProps) {
  const platforms = useMemo(
    () => Array.from(new Set(courses.map((course) => course.platform).filter(Boolean))),
    [courses],
  );
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : "All Courses",
  );
  const [platform, setPlatform] = useState(
    initialPlatform && platforms.includes(initialPlatform) ? initialPlatform : "All platforms",
  );

  const visibleCourses = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return courses.filter((course) => {
      const categoryMatch = category === "All Courses" || course.category === category;
      const platformMatch = platform === "All platforms" || course.platform === platform;
      if (!categoryMatch || !platformMatch) {
        return false;
      }
      if (!needle) {
        return true;
      }
      const haystack = [
        course.title,
        course.shortDescription,
        course.category,
        course.platform,
        course.level,
        ...course.industryApplications,
        ...course.learningOutcomes,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [category, courses, platform, query]);

  return (
    <>
      <div className="col-lg-12">
        <div className="cloud-catalogue-tools">
          <label className="cloud-search">
            <span className="visually-hidden">Search courses</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search courses, topics, or platforms"
              aria-label="Search courses"
            />
          </label>
          <div className="filters" role="tablist" aria-label="Filter courses by category">
            <ul>
              {["All Courses", ...categories].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className={category === item ? "active" : undefined}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="filters" role="tablist" aria-label="Filter courses by platform">
            <ul>
              {["All platforms", ...platforms].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    className={platform === item ? "active" : undefined}
                    onClick={() => setPlatform(item)}
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="col-lg-12">
        <p className="cloud-result-count">
          {visibleCourses.length} {visibleCourses.length === 1 ? "course" : "courses"}
        </p>
        <div className="row grid">
          {visibleCourses.map((course, index) => (
            <div className="col-lg-4 templatemo-item-col" key={course.slug}>
              <Reveal delay={Math.min(index, 8) * 40}>
                <CourseGridCard course={course} />
              </Reveal>
            </div>
          ))}
        </div>
        {visibleCourses.length === 0 ? (
          <p className="cloud-empty">No courses match that search. Try a platform such as AWS, Azure, or AI.</p>
        ) : null}
      </div>
    </>
  );
}
