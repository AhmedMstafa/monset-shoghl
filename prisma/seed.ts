import { prisma } from '@/lib/prisma';

async function main() {
  await prisma.skill.createMany({
    data: [
      { id: 1, name: 'Software & Technology' },
      { id: 2, name: 'Creative Arts & Design' },
      { id: 3, name: 'Marketing & Sales' },
      { id: 4, name: 'Engineering & Architecture' },
      { id: 5, name: 'Manual Trades & Maintenance' },
      { id: 6, name: 'Healthcare & Nursing' },
      { id: 7, name: 'Business & Consulting' },
      { id: 8, name: 'Education & Training' },
    ],
    skipDuplicates: true,
  });

  await prisma.subSkill.createMany({
    data: [
      { name: 'React.js & Next.js', skillId: 1 },
      { name: 'Node.js & NestJS', skillId: 1 },
      { name: 'Python & Data Science', skillId: 1 },
      { name: 'Cybersecurity', skillId: 1 },
      { name: 'DevOps & AWS', skillId: 1 },
      { name: 'Logo & Branding', skillId: 2 },
      { name: 'UI/UX Design', skillId: 2 },
      { name: '3D Modeling & Rendering', skillId: 2 },
      { name: 'Motion Graphics', skillId: 2 },
      { name: 'Photography', skillId: 2 },
      { name: 'SEO Optimization', skillId: 3 },
      { name: 'Social Media Strategy', skillId: 3 },
      { name: 'Google Ads Management', skillId: 3 },
      { name: 'Email Marketing', skillId: 3 },
      { name: 'Interior Design', skillId: 4 },
      { name: 'Civil Engineering', skillId: 4 },
      { name: 'AutoCAD & Revit', skillId: 4 },
      { name: 'Plumbing', skillId: 5 },
      { name: 'Electrical Wiring', skillId: 5 },
      { name: 'Carpentry', skillId: 5 },
      { name: 'HVAC Maintenance', skillId: 5 },
      { name: 'Physical Therapy', skillId: 6 },
      { name: 'Medical Lab Tech', skillId: 6 },
      { name: 'Nursing Care', skillId: 6 },
      { name: 'Business Strategy', skillId: 7 },
      { name: 'Financial Accounting', skillId: 7 },
      { name: 'Project Management (PMP)', skillId: 7 },
      { name: 'English Tutoring', skillId: 8 },
      { name: 'Mathematics Teaching', skillId: 8 },
    ],
    skipDuplicates: true,
  });

  await prisma.specialization.createMany({
    data: [
      { name: 'Full Stack Web Developer' },
      { name: 'Cloud Infrastructure Engineer' },
      { name: 'Brand Identity Designer' },
      { name: 'Industrial Electrician' },
      { name: 'Content Marketing Manager' },
      { name: 'Residential Plumber' },
      { name: 'Corporate Financial Analyst' },
      { name: 'AI & Machine Learning Expert' },
      { name: 'Video Production Specialist' },
    ],
    skipDuplicates: true,
  });

  await prisma.language.createMany({
    data: [
      { name: 'Arabic' },
      { name: 'English' },
      { name: 'French' },
      { name: 'Spanish' },
      { name: 'German' },
      { name: 'Chinese' },
      { name: 'Turkish' },
      { name: 'Italian' },
    ],
    skipDuplicates: true,
  });

  await prisma.tag.createMany({
    data: [
      {
        name: 'Verified Identity',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/7641/7641727.png',
      },
      {
        name: 'Top Rated Plus',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/2107/2107957.png',
      },
      {
        name: 'Quick Response',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/3241/3241555.png',
      },
      {
        name: 'Expert Level',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
      },
      {
        name: 'Available Now',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/5610/5610944.png',
      },
      {
        name: 'Rising Talent',
        imageUrl: 'https://cdn-icons-png.flaticon.com/512/1042/1042680.png',
      },
    ],
    skipDuplicates: true,
  });

  await prisma.workerExternalProfile.createMany({
    data: [
      {
        platform: 'Upwork',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/upwork.svg',
        profileUrl: 'https://www.upwork.com/freelancers/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'LinkedIn',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/linkedin-icon-2.svg',
        profileUrl: 'https://www.linkedin.com/in/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'GitHub',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/github-icon-1.svg',
        profileUrl: 'https://github.com/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'Behance',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/behance-1.svg',
        profileUrl: 'https://www.behance.net/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'Dribbble',
        logoUrl: 'https://cdn.worldvectorlogo.com/logos/dribbble-icon-1.svg',
        profileUrl: 'https://dribbble.com/',
        workerProfileDetailId: 0,
      },
      {
        platform: 'Stack Overflow',
        logoUrl:
          'https://cdn.worldvectorlogo.com/logos/stack-overflow-icon.svg',
        profileUrl: 'https://stackoverflow.com/users/',
        workerProfileDetailId: 0,
      },
    ],
    skipDuplicates: true,
  });

  console.log('✅ Seed data inserted successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

//npx tsx prisma/seed.ts
