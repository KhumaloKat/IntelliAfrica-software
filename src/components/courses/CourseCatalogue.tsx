"use client";

import { useMemo, useState } from "react";
import type { Course } from "@/lib/data";
import { CourseGridCard } from "@/components/courses/CourseGridCard";
import { Reveal } from "@/components/ui/Reveal";

type CourseCatalogueProps = {
  courses: Course[];
  categories: string[];
};

export function CourseCatalogue({
  courses,
  categories,
}: CourseCatalogueProps) {
  const [filter, setFilter] = useState("All Courses");

  const visibleCourses = useMemo(() => {
    if (filter === "All Courses") {
      return courses;
    }
    return courses.filter((course) => course.category === filter);
  }, [courses, filter]);

  return (
    <>
      <div className="col-lg-12">
        <div className="filters" role="tablist" aria-label="Filter courses by category">
          <ul>
            <li
              className={filter === "All Courses" ? "active" : undefined}
              onClick={() => setFilter("All Courses")}
            >
              All Courses
            </li>
            {categories.map((item) => (
              <li
                key={item}
                className={filter === item ? "active" : undefined}
                onClick={() => setFilter(item)}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="col-lg-12">
        <div className="row grid">
          {visibleCourses.map((course, index) => (
            <div className="col-lg-4 templatemo-item-col" key={course.slug}>
              <Reveal delay={index * 60}>
                <CourseGridCard course={course} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
