"use client";

import { useMemo, useState } from "react";
import type { Course } from "@/lib/data";
import { groupCoursesByTier } from "@/lib/course-tiers";
import { CourseGridCard } from "@/components/courses/CourseGridCard";
import { Reveal } from "@/components/ui/Reveal";

type CourseCatalogueProps = {
  courses: Course[];
  categories: string[];
  initialQuery?: string;
  initialCategory?: string;
};

export function CourseCatalogue({
  courses,
  categories,
  initialQuery = "",
  initialCategory = "",
}: CourseCatalogueProps) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : "All Courses",
  );

  const visibleCourses = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return courses.filter((course) => {
      const categoryMatch = category === "All Courses" || course.category === category;
      if (!categoryMatch) {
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
  }, [category, courses, query]);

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
        </div>
      </div>
      <div className="col-lg-12">
        <p className="cloud-result-count">
          {visibleCourses.length}{" "}
          {visibleCourses.length === 1 ? "course" : "courses"}, numbered in tier order
        </p>
        {visibleCourses.length === 0 ? (
          <p className="cloud-empty">No courses match that search. Try a platform such as AWS, Azure, or AI.</p>
        ) : (
          groupCoursesByTier(visibleCourses).map((group, groupIndex, groups) => {
            const start =
              groups
                .slice(0, groupIndex)
                .reduce((total, item) => total + item.courses.length, 0) + 1;
            const end = start + group.courses.length - 1;
            return (
              <section className="course-tier-block" key={group.level}>
                <h3>{group.level}</h3>
                <p className="course-tier-range">
                  {start === end ? `Course ${start}` : `Courses ${start}–${end}`}
                </p>
                <div className="row grid">
                  {group.courses.map((course, index) => (
                    <div className="col-lg-4 templatemo-item-col" key={course.slug}>
                      <Reveal delay={Math.min(index, 8) * 40}>
                        <div className="course-numbered">
                          <span className="course-number">{start + index}</span>
                          <CourseGridCard course={course} />
                        </div>
                      </Reveal>
                    </div>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>
    </>
  );
}
