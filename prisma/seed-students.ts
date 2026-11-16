import { PrismaClient, UserRole, EnrollmentStatus, EnrollmentRequestStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

export type SampleStudent = {
  name: string;
  email: string;
  password?: string;
  enrolledCourses: {
    slug: string;
    status: EnrollmentStatus;
    completedPercent?: number; // 0 to 100
    certificateNumber?: string;
    enrolledAt?: Date;
    completedAt?: Date;
  }[];
  requests?: {
    courseSlug: string;
    phone: string;
    organization?: string;
    country?: string;
    trainingType: string;
    numberOfParticipants: number;
    experienceLevel?: string;
    message?: string;
    status: EnrollmentRequestStatus;
    quoteAmount?: number;
    quoteCurrency?: string;
  }[];
};

export const sampleStudents: SampleStudent[] = [
  {
    name: "test1",
    email: "generoussiya@gmail.com",
    enrolledCourses: [
      {
        slug: "agricultural-drone-training",
        status: EnrollmentStatus.ACTIVE,
        completedPercent: 60,
        enrolledAt: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000),
      },
      {
        slug: "multispectral-imaging-precision-agriculture",
        status: EnrollmentStatus.ACTIVE,
        completedPercent: 40,
        enrolledAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      },
    ],
    requests: [
      {
        courseSlug: "multispectral-imaging-precision-agriculture",
        phone: "0987565434",
        organization: "student",
        country: "South Africa",
        trainingType: "Individual",
        numberOfParticipants: 1,
        experienceLevel: "Beginner",
        message: "i request this training",
        status: EnrollmentRequestStatus.APPROVED,
        quoteAmount: 6000,
        quoteCurrency: "ZAR",
      },
    ],
  },
];

export async function cleanupOtherSampleStudents(prisma: PrismaClient) {
  const sampleEmails = [
    "thabo.dlamini@example.com",
    "naledi.mokoena@example.com",
    "sipho.sithole@example.com",
    "zanele.khumalo@example.com",
    "kabelo.molefe@example.com",
    "amina.diallo@example.com",
    "student.phase5@intelliafrica.local",
    "student.a.phase6@intelliafrica.local",
    "student.b.phase6@intelliafrica.local",
  ];

  await prisma.user.deleteMany({
    where: {
      email: {
        in: sampleEmails,
      },
    },
  });
}

export async function seedStudents(prisma: PrismaClient) {
  console.log("Seeding generoussiya student account...");

  await cleanupOtherSampleStudents(prisma);

  const defaultPassword = process.env.STUDENT_DEFAULT_PASSWORD || "Student123!";
  const passwordHash = await bcrypt.hash(defaultPassword, 12);

  // Fetch all existing courses with their modules and lessons for lesson progress tracking
  const courses = await prisma.course.findMany({
    include: {
      modules: {
        include: {
          lessons: {
            orderBy: { sortOrder: "asc" },
          },
        },
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  const courseBySlug = new Map(courses.map((c) => [c.slug, c]));

  for (const studentData of sampleStudents) {
    const existing = await prisma.user.findUnique({
      where: { email: studentData.email.toLowerCase().trim() },
    });

    const student = await prisma.user.upsert({
      where: { email: studentData.email.toLowerCase().trim() },
      create: {
        name: studentData.name,
        email: studentData.email.toLowerCase().trim(),
        passwordHash,
        role: UserRole.STUDENT,
        isEmailVerified: true,
        emailVerified: new Date(),
      },
      update: {
        name: studentData.name,
        role: UserRole.STUDENT,
        isEmailVerified: true,
        emailVerified: existing?.emailVerified ?? new Date(),
      },
    });

    for (const ec of studentData.enrolledCourses) {
      const course = courseBySlug.get(ec.slug);
      if (!course) {
        console.warn(`Course slug ${ec.slug} not found in database. Skipping.`);
        continue;
      }

      // Upsert enrollment
      await prisma.enrollment.upsert({
        where: {
          userId_courseId: {
            userId: student.id,
            courseId: course.id,
          },
        },
        create: {
          userId: student.id,
          courseId: course.id,
          status: ec.status,
          enrolledAt: ec.enrolledAt ?? new Date(),
          completedAt: ec.status === EnrollmentStatus.COMPLETED ? (ec.completedAt ?? new Date()) : null,
        },
        update: {
          status: ec.status,
          completedAt: ec.status === EnrollmentStatus.COMPLETED ? (ec.completedAt ?? new Date()) : null,
        },
      });

      // Populate lesson progress
      const allLessons = course.modules.flatMap((m) => m.lessons);
      const totalLessons = allLessons.length;

      if (totalLessons > 0) {
        const percent = ec.completedPercent ?? (ec.status === EnrollmentStatus.COMPLETED ? 100 : 0);
        const completedCount = Math.round((percent / 100) * totalLessons);

        for (let i = 0; i < totalLessons; i++) {
          const lesson = allLessons[i];
          const isCompleted = i < completedCount;

          await prisma.lessonProgress.upsert({
            where: {
              userId_lessonId: {
                userId: student.id,
                lessonId: lesson.id,
              },
            },
            create: {
              userId: student.id,
              lessonId: lesson.id,
              completed: isCompleted,
              completedAt: isCompleted ? new Date() : null,
              lastAccessedAt: new Date(),
            },
            update: {
              completed: isCompleted,
              completedAt: isCompleted ? new Date() : null,
              lastAccessedAt: new Date(),
            },
          });
        }
      }

      // If completed and certificateNumber provided, upsert certificate
      if (ec.status === EnrollmentStatus.COMPLETED && ec.certificateNumber) {
        await prisma.certificate.upsert({
          where: {
            userId_courseId: {
              userId: student.id,
              courseId: course.id,
            },
          },
          create: {
            userId: student.id,
            courseId: course.id,
            certificateNumber: ec.certificateNumber,
            statement: `IntelliAfrica completion record for ${course.title}. This is not an award from an external examining body.`,
            issuedAt: ec.completedAt ?? new Date(),
          },
          update: {
            certificateNumber: ec.certificateNumber,
            statement: `IntelliAfrica completion record for ${course.title}. This is not an award from an external examining body.`,
            issuedAt: ec.completedAt ?? new Date(),
          },
        });
      }
    }

    // Seed enrollment requests
    if (studentData.requests) {
      for (const req of studentData.requests) {
        const course = courseBySlug.get(req.courseSlug);
        if (!course) continue;

        const existingReq = await prisma.enrollmentRequest.findFirst({
          where: {
            email: student.email,
            courseId: course.id,
          },
        });

        if (!existingReq) {
          await prisma.enrollmentRequest.create({
            data: {
              courseId: course.id,
              userId: student.id,
              fullName: student.name,
              email: student.email,
              phone: req.phone,
              organization: req.organization,
              country: req.country,
              trainingType: req.trainingType,
              numberOfParticipants: req.numberOfParticipants,
              experienceLevel: req.experienceLevel,
              message: req.message,
              status: req.status,
              quoteAmount: req.quoteAmount,
              quoteCurrency: req.quoteCurrency,
              quoteSentAt: req.quoteAmount ? new Date() : null,
              approvedAt: req.status === EnrollmentRequestStatus.APPROVED ? new Date() : null,
            },
          });
        }
      }
    }

    console.log(`- Seeded student: ${student.name} (${student.email}) with ${studentData.enrolledCourses.length} enrollments`);
  }

  console.log("Finished seeding students.");
}

// Allow standalone execution
if (process.argv[1]?.includes("seed-students")) {
  const prisma = new PrismaClient();
  seedStudents(prisma)
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(async () => {
      await prisma.$disconnect();
    });
}
