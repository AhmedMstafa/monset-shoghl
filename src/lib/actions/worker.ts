'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import type { ActionResponse } from '@/types/api';
import type { WorkerDetail } from '@/types/worker';
import { prisma } from '@/lib/prisma';
import {
  findWorkerById,
  updateWorker,
  recalculateWorkerCompletion,
  getAllActiveWorkers,
} from '@/lib/services/worker.service';
import { updateUser } from '@/lib/services/user.service';
import {
  createWorkerProfileDetail,
  deleteWorkerProfileDetail,
  getWorkerProfileDetails,
  updateWorkerProfileDetail,
} from '@/lib/services/worker-details.service';
import {
  createWorkerExternalProfile,
  updateWorkerExternalProfile,
} from '@/lib/services/external-profile.service';
import { updateVerification } from '@/lib/services/verification.service';
import { getReviewsForWorker } from '../services/review.service';
import { logger } from '../logger';

const PROFILE_PATH = '/worker-dashboard/profile';

export async function getWorkerProfileAction(): Promise<
  ActionResponse<WorkerDetail>
> {
  const session = await auth();
  if (!session?.user || session.user.accountType !== 'WORKER') {
    return { success: false, message: 'Unauthorized: Workers only.' };
  }
  try {
    const worker = await findWorkerById(parseInt(session.user.id));
    if (!worker)
      return { success: false, message: 'Worker profile not found.' };
    return { success: true, data: worker };
  } catch {
    return { success: false, message: 'Failed to fetch profile.' };
  }
}

export async function updateWorkerProfileAction(formData: {
  firstName: string;
  lastName: string;
  gender: 'MALE' | 'FEMALE';
  jobTitle: string;
  categoryId?: number;
  nationality: string;
  country: string;
  city: string;
  district?: string;
  nationalId?: string;
  bio?: string;
  fullName?: string;
  skills?: {
    id?: number;
    skillId?: number;
    subSkillId?: number;
    level: number;
  }[];
  certifications?: {
    id?: number;
    name: string;
    level: number;
  }[];
  languages?: {
    id?: number;
    languageId?: number;
    name: string;
    level: number;
  }[];
  badges?: {
    id?: number;
    tagId?: number;
    name: string;
  }[];
  externalProfiles?: {
    id?: number;
    detailId?: number;
    platform: string;
    profileUrl: string;
  }[];
}): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user)
    return { success: false, message: 'يجب تسجيل الدخول أولاً' };

  try {
    const userId = parseInt(session.user.id);

    await updateUser(userId, {
      fullName: `${formData.firstName} ${formData.lastName}`.trim(),
    });

    await updateWorker(userId, {
      firstName: formData.firstName,
      lastName: formData.lastName,
      gender: formData.gender,
      jobTitle: formData.jobTitle,
      categoryId: formData.categoryId,
      bio: formData.bio,
      nationality: formData.nationality,
      country: formData.country,
      city: formData.city,
      district: formData.district,
      nationalId: formData.nationalId,
    });

    const existingDetails = await getWorkerProfileDetails(userId);
    const existingSkillDetailIds = existingDetails
      .filter((d) => d.skillId !== null || d.subSkillId !== null)
      .map((d) => d.id);
    const submittedSkillIds =
      formData.skills
        ?.filter((s) => typeof s.id === 'number')
        .map((s) => s.id) ?? [];

    const skillIdsToRemove = existingSkillDetailIds.filter(
      (id) => !submittedSkillIds.includes(id),
    );

    for (const skillId of skillIdsToRemove) {
      await deleteWorkerProfileDetail(skillId);
    }

    if (formData.skills?.length) {
      for (const s of formData.skills) {
        if (s.id) {
          await updateWorkerProfileDetail(s.id, { skillProficiency: s.level });
        } else {
          await createWorkerProfileDetail(userId, {
            skillId: s.skillId,
            subSkillId: s.subSkillId,
            skillProficiency: s.level,
          });
        }
      }
    }

    const existingLanguageDetailIds = existingDetails
      .filter((d) => d.languageId !== null)
      .map((d) => d.id);
    const submittedLanguageIds =
      formData.languages
        ?.filter((l) => typeof l.id === 'number')
        .map((l) => l.id) ?? [];

    const languageIdsToRemove = existingLanguageDetailIds.filter(
      (id) => !submittedLanguageIds.includes(id),
    );

    for (const languageId of languageIdsToRemove) {
      await deleteWorkerProfileDetail(languageId);
    }

    if (formData.languages?.length) {
      for (const l of formData.languages) {
        if (l.id) {
          await updateWorkerProfileDetail(l.id, {
            languageId: l.languageId,
            languageProficiency: l.level,
          });
        } else {
          await createWorkerProfileDetail(userId, {
            languageId: l.languageId,
            languageProficiency: l.level,
          });
        }
      }
    }

    const existingBadgeDetailIds = existingDetails
      .filter((d) => d.tagId !== null)
      .map((d) => d.id);
    const submittedBadgeIds =
      formData.badges
        ?.filter((b) => typeof b.id === 'number')
        .map((b) => b.id) ?? [];

    const badgeIdsToRemove = existingBadgeDetailIds.filter(
      (id) => !submittedBadgeIds.includes(id),
    );

    for (const detailId of badgeIdsToRemove) {
      await deleteWorkerProfileDetail(detailId);
    }

    if (formData.badges?.length) {
      for (const b of formData.badges) {
        if (b.id) {
          if (!b.tagId) {
            await deleteWorkerProfileDetail(b.id);
            continue;
          }
          await updateWorkerProfileDetail(b.id, { tagId: b.tagId });
        } else if (b.tagId) {
          await createWorkerProfileDetail(userId, { tagId: b.tagId });
        }
      }
    }

    const existingCertificationDetailIds = existingDetails
      .filter((d) => d.verificationId !== null)
      .map((d) => d.id);
    const submittedCertificationIds =
      formData.certifications
        ?.filter((c) => typeof c.id === 'number')
        .map((c) => c.id) ?? [];

    const certificationIdsToRemove = existingCertificationDetailIds.filter(
      (id) => !submittedCertificationIds.includes(id),
    );

    for (const detailId of certificationIdsToRemove) {
      await deleteWorkerProfileDetail(detailId);
    }

    if (formData.certifications?.length) {
      for (const c of formData.certifications) {
        const certificationName = c.name?.trim();
        if (!certificationName) {
          if (typeof c.id === 'number') {
            await deleteWorkerProfileDetail(c.id);
          }
          continue;
        }

        const existingCert = c.id
          ? existingDetails.find((d) => d.id === c.id)
          : undefined;

        if (existingCert?.verificationId) {
          await updateVerification(existingCert.verificationId, {
            documentNumber: certificationName,
          });
          await updateWorkerProfileDetail(existingCert.id, {
            skillProficiency: c.level,
          });
        } else {
          const existingVerification = await prisma.verification.findFirst({
            where: {
              documentNumber: certificationName,
              type: 'FREELANCE_DOCUMENT',
            },
          });

          let verificationId: number;
          if (existingVerification) {
            verificationId = existingVerification.id;
          } else {
            const newVer = await prisma.verification.create({
              data: {
                type: 'FREELANCE_DOCUMENT',
                documentNumber: certificationName,
                status: 'PENDING',
              },
            });
            verificationId = newVer.id;
          }

          if (existingCert?.id) {
            await updateWorkerProfileDetail(existingCert.id, {
              verificationId,
              skillProficiency: c.level,
            });
          } else {
            await createWorkerProfileDetail(userId, {
              verificationId,
              skillProficiency: c.level,
            });
          }
        }
      }
    }

    const existingExternalProfileDetailIds = existingDetails
      .filter((d) => d.workerExternalProfileId !== null)
      .map((d) => d.id);
    const submittedExternalProfileDetailIds =
      formData.externalProfiles
        ?.filter((ep) => typeof ep.detailId === 'number')
        .map((ep) => ep.detailId) ?? [];

    const externalProfileDetailIdsToRemove =
      existingExternalProfileDetailIds.filter(
        (id) => !submittedExternalProfileDetailIds.includes(id),
      );

    for (const detailId of externalProfileDetailIdsToRemove) {
      await deleteWorkerProfileDetail(detailId);
    }

    if (formData.externalProfiles?.length) {
      for (const ep of formData.externalProfiles) {
        if (!ep.profileUrl.trim()) {
          if (typeof ep.detailId === 'number') {
            await deleteWorkerProfileDetail(ep.detailId);
          }
          continue;
        }

        if (ep.id) {
          await updateWorkerExternalProfile(ep.id, {
            platform: ep.platform,
            profileUrl: ep.profileUrl,
          });
        } else {
          await createWorkerExternalProfile(userId, {
            platform: ep.platform,
            profileUrl: ep.profileUrl,
          });
        }
      }
    }

    await recalculateWorkerCompletion(userId);

    revalidatePath(PROFILE_PATH);
    return { success: true, message: 'تم حفظ كافة التغييرات بنجاح' };
  } catch (error) {
    logger.error('updateWorkerProfileAction Error:', error);
    return { success: false, message: 'فشل في حفظ التغييرات' };
  }
}

export async function saveWorkerImageAction(
  imageUrl: string,
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user || session.user.accountType !== 'WORKER') {
    return { success: false, message: 'Unauthorized: Workers only.' };
  }
  if (!imageUrl?.startsWith('http')) {
    return { success: false, message: 'رابط الصورة غير صحيح' };
  }
  try {
    const userId = parseInt(session.user.id);
    await updateUser(userId, { image: imageUrl });
    await recalculateWorkerCompletion(userId);
    revalidatePath(PROFILE_PATH);
    return { success: true, message: 'تم تحديث الصورة بنجاح' };
  } catch {
    return { success: false, message: 'فشل حفظ الصورة' };
  }
}

export async function getAllWorkersAction(): Promise<ActionResponse> {
  try {
    const workers = await getAllActiveWorkers();
    return { success: true, data: workers };
  } catch {
    return { success: false, message: 'Failed to fetch workers.' };
  }
}

export async function getWorkerDetailByIdAction(
  workerId: number,
): Promise<ActionResponse> {
  if (!workerId || isNaN(workerId)) {
    return { success: false, message: 'معرف المشتغل غير صحيح.' };
  }
  try {
    const worker = await findWorkerById(workerId);
    if (!worker) {
      return { success: false, message: 'لم يتم العثور على ملف المشتغل.' };
    }

    const reviewData = await getReviewsForWorker(workerId).catch(() => ({
      averageRating: 0,
      reviews: [],
    }));

    const fullWorkerData = {
      ...worker,
      ratingQuality: reviewData.averageRating || 0,
      reviewsList: reviewData.reviews || [],
    };

    return { success: true, data: fullWorkerData };
  } catch (error) {
    logger.error('Error in getWorkerDetailByIdAction:', error);
    return { success: false, message: 'فشل في جلب تفاصيل المشتغل.' };
  }
}
