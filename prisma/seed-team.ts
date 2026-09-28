import { PrismaClient } from "@prisma/client";

const teamRoster: {
  slug: string;
  kind: "PERSON" | "DEPARTMENT";
  name: string;
  role: string;
  image: string;
  bio: string | null;
  sortOrder: number;
  reportsToSlug: string | null;
}[] = [
  {
    slug: "prof-pa-owolawi",
    kind: "PERSON",
    name: "Prof PA Owolawi",
    role: "Director Manager",
    image: "/team/pa-owolawi.jpg",
    bio: "Leads IntelliAfrica’s strategy and operations across training, engineering, and technology.",
    sortOrder: 0,
    reportsToSlug: null,
  },
  {
    slug: "precision-agriculture",
    kind: "DEPARTMENT",
    name: "Precision Agriculture",
    role: "Department",
    image: "",
    bio: null,
    sortOrder: 1,
    reportsToSlug: "prof-pa-owolawi",
  },
  {
    slug: "mechanical-engineering",
    kind: "DEPARTMENT",
    name: "Mechanical Engineering",
    role: "Department",
    image: "",
    bio: null,
    sortOrder: 2,
    reportsToSlug: "prof-pa-owolawi",
  },
  {
    slug: "drone-technology",
    kind: "DEPARTMENT",
    name: "Drone Technology",
    role: "Department",
    image: "",
    bio: null,
    sortOrder: 3,
    reportsToSlug: "prof-pa-owolawi",
  },
  {
    slug: "web-developer",
    kind: "DEPARTMENT",
    name: "Web Developer",
    role: "Department",
    image: "",
    bio: null,
    sortOrder: 4,
    reportsToSlug: "prof-pa-owolawi",
  },
  {
    slug: "ismack-mokua",
    kind: "PERSON",
    name: "Ismack Mokua",
    role: "Aerial Application & Integrated Pest Management",
    image: "/team/ismack-mokua.jpg",
    bio: "Plans and delivers aerial crop spraying and integrated pest management programmes.",
    sortOrder: 1,
    reportsToSlug: "precision-agriculture",
  },
  {
    slug: "thabiso-kolobe",
    kind: "PERSON",
    name: "Thabiso Kolobe",
    role: "Weed Control",
    image: "/team/thabiso-kolobe.jpg",
    bio: "Uses drone-based methods to identify weeds and carry out targeted weed control.",
    sortOrder: 2,
    reportsToSlug: "precision-agriculture",
  },
  {
    slug: "trevor-nhleko",
    kind: "PERSON",
    name: "Trevor Nhleko",
    role: "3D Modelling",
    image: "/team/trevor-nhleko.jpg",
    bio: "Produces 3D models and technical designs that support mechanical and drone systems.",
    sortOrder: 1,
    reportsToSlug: "mechanical-engineering",
  },
  {
    slug: "fortune-ntimane",
    kind: "PERSON",
    name: "Fortune Ntimane",
    role: "Structural Design",
    image: "/team/fortune-ntimane.jpg",
    bio: "Designs and reviews structural components for equipment, frames, and field systems.",
    sortOrder: 2,
    reportsToSlug: "mechanical-engineering",
  },
  {
    slug: "tebogo",
    kind: "PERSON",
    name: "Tebogo",
    role: "Technician",
    image: "/team/tebogo-makwala.png",
    bio: "Supports assembly, servicing, and workshop maintenance for mechanical systems.",
    sortOrder: 3,
    reportsToSlug: "mechanical-engineering",
  },
  {
    slug: "khumalo-katleho",
    kind: "PERSON",
    name: "Khumalo Katleho",
    role: "Computer System & Drone Engineer",
    image: "/team/khumalo-katleho.png",
    bio: "Builds and maintains computer systems and drone engineering platforms.",
    sortOrder: 1,
    reportsToSlug: "drone-technology",
  },
  {
    slug: "mahlatse-phatlane",
    kind: "PERSON",
    name: "Mahlatse Phatlane",
    role: "Software Developer",
    image: "/team/mahlatse-phatlane.png",
    bio: "Develops software for the IntelliAfrica website and related digital tools.",
    sortOrder: 1,
    reportsToSlug: "web-developer",
  },
  {
    slug: "mahlogonolo-patlane",
    kind: "PERSON",
    name: "Mahlogonolo Patlane",
    role: "Software Developer",
    image: "/team/mahlogonolo-patlane.png",
    bio: "Develops software for the IntelliAfrica website and related digital tools.",
    sortOrder: 2,
    reportsToSlug: "web-developer",
  },
];

export async function seedTeamMembers(prisma: PrismaClient) {
  await prisma.teamMember.updateMany({ data: { reportsToId: null } });
  await prisma.teamMember.deleteMany();

  for (const member of teamRoster) {
    await prisma.teamMember.upsert({
      where: { slug: member.slug },
      create: {
        slug: member.slug,
        kind: member.kind,
        name: member.name,
        role: member.role,
        image: member.image,
        bio: member.bio,
        sortOrder: member.sortOrder,
      },
      update: {
        kind: member.kind,
        name: member.name,
        role: member.role,
        image: member.image,
        bio: member.bio,
        sortOrder: member.sortOrder,
      },
    });
  }

  const teamBySlug = new Map(
    (await prisma.teamMember.findMany({ select: { id: true, slug: true } })).map(
      (member) => [member.slug, member.id],
    ),
  );

  for (const member of teamRoster) {
    const reportsToId = member.reportsToSlug
      ? teamBySlug.get(member.reportsToSlug) ?? null
      : null;
    await prisma.teamMember.update({
      where: { slug: member.slug },
      data: { reportsToId },
    });
  }

  console.log(`Seeded ${teamRoster.length} team organogram entries.`);
}

async function main() {
  const prisma = new PrismaClient();
  try {
    await seedTeamMembers(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

const invokedDirectly = process.argv[1]?.includes("seed-team");
if (invokedDirectly) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
