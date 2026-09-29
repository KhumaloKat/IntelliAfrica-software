import Image from "next/image";
import Link from "next/link";
import type { Course } from "@/lib/data";

type CourseCardProps = {
  course: Course;
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="item">
      <Link href={`/courses/${course.slug}`}>
        <Image src={course.image} alt="" width={640} height={420} />
        <div className="down-content">
          <h4>{course.title}</h4>
          <div className="info">
            <div className="row">
              <div className="col-8">
                <ul>
                  <li>{course.category}</li>
                </ul>
              </div>
              <div className="col-4">
                <span>{course.level}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
