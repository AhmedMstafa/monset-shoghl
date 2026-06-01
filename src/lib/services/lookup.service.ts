import { prisma } from '@/lib/prisma';

export async function getAllLookups() {
  const [
    categories,
    skills,
    specializations,
    languages,
    tags,
    workerExternalProfiles,
  ] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: 'asc' } }),
    prisma.skill.findMany({
      include: { subSkills: true },
      orderBy: { name: 'asc' },
    }),
    prisma.specialization.findMany({ orderBy: { name: 'asc' } }),
    prisma.language.findMany({ orderBy: { name: 'asc' } }),
    prisma.tag.findMany({ orderBy: { name: 'asc' } }),
    prisma.workerExternalProfile.findMany({
      distinct: ['platform'],
      orderBy: { id: 'asc' },
      select: { logoUrl: true, platform: true },
    }),
  ]);

  return {
    categories,
    skills,
    specializations,
    languages,
    tags,
    workerExternalProfiles,
  };
}
