'use server';

import {
  MasterRegistrationInput,
  masterRegistrationSchema,
} from '@/lib/validations/auth';
import { ActionResponse } from '@/types/api';
import { createUser, isUserExist } from '../services/user.service';
import { createWorker } from '../services/worker.service';
import { createCustomer } from '../services/customer.service';
import { createCompany } from '../services/company.service';
import { createWorkerProfileDetail } from '../services/worker-details.service';
import { createPortfolioImage } from '../services/portfolio-image.service';
import { generateToken } from '../services/auth.register.service';

export async function registerUserAction(
  input: MasterRegistrationInput,
): Promise<ActionResponse> {
  const result = masterRegistrationSchema.safeParse(input);

  if (!result.success) {
    return {
      success: false,
      errors: result.error.flatten().fieldErrors as Record<string, string[]>,
      message: 'Invalid input data',
    };
  }

  const { location, skills, subSkills, portfolioImages, ...data } = result.data;

  const commonLocation = {
    country: location.country || '',
    city: location.city || '',
    district: location.district || null,
  };

  try {
    if (await isUserExist(data.phone, data.email)) {
      return {
        success: false,
        message: 'Phone number or email is already registered',
      };
    }

    const user = await createUser({
      phone: data.phone,
      email: data.email,
      password: data.password,
      accountType: data.accountType,
      entityType: data.entityType,
      image: data.image || '',
    });

    const connectUser = { user: { connect: { id: user.id } } };

    if (
      data.accountType === 'WORKER' &&
      data.entityType === 'INDIVIDUAL' &&
      data.workerProfile
    ) {
      const { gender, ...profileData } = data.workerProfile;

      await createWorker(user.id, {
        ...profileData,
        ...commonLocation,
        ...connectUser,
        gender: gender || 'MALE',
      });

      if (skills && skills.length > 0) {
        for (const id of skills) {
          try {
            await createWorkerProfileDetail(user.id, {
              skillId: id,
              subSkillId: undefined,
            });
          } catch {}
        }
      }

      if (subSkills && subSkills.length > 0) {
        for (const id of subSkills) {
          try {
            await createWorkerProfileDetail(user.id, {
              skillId: undefined,
              subSkillId: id,
            });
          } catch {}
        }
      }

      if (portfolioImages && portfolioImages.length > 0) {
        for (const img of portfolioImages) {
          try {
            await createPortfolioImage(user.id, {
              url: img.url,
              title: img.title || undefined,
              detail: img.detail || undefined,
            });
          } catch {}
        }
      }
    } else if (
      data.accountType === 'WORKER' &&
      data.entityType === 'COMPANY' &&
      data.companyDetails
    ) {
      await createCompany(user.id, {
        ...data.companyDetails,
        ...commonLocation,
        ...connectUser,
      });
    } else if (data.accountType === 'CUSTOMER' && data.customerProfile) {
      const { gender, ...customerData } = data.customerProfile;
      await createCustomer(user.id, {
        ...customerData,
        ...commonLocation,
        ...connectUser,
        gender: gender || 'MALE',
      });
    }

    return {
      success: true,
      data: {
        user,
        token: generateToken(user.id, user.accountType),
      },
      message: 'Account created successfully',
    };
  } catch (error: unknown) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'An unexpected error occurred',
    };
  }
}

export async function checkPhoneAvailability(phone: string) {
  try {
    const user = await isUserExist(phone);
    return {
      exists: !!user,
      message: user ? 'Phone number already registered' : null,
    };
  } catch {
    return {
      exists: false,
      error: 'Error checking phone availability',
    };
  }
}

export async function checkEmailAvailability(email: string) {
  try {
    const user = await isUserExist(undefined, email);
    return {
      exists: !!user,
      message: user ? 'Email already registered' : null,
    };
  } catch {
    return {
      exists: false,
      error: 'Error checking email availability',
    };
  }
}
