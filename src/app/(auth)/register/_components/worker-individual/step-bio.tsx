'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

import Form from '../form';
import FormBody from '../form/form-body';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import FormInput from '../form/form-input';
import AvatarUpload from '../form/avatar-upload';

import { updateUserData } from '@/redux/features/auth-registration-slice';
import { auth as authDict } from '@/dictionaries/ar.json';

const dict = authDict.register.stepIndividualBio;
const v = authDict.register.validations;

interface StepBioProps {
  onNext: () => void;
  onPrev: () => void;
}

export default function StepBio({ onNext, onPrev }: StepBioProps) {
  const dispatch = useDispatch();
  const savedData = useSelector((state: RootState) => state.authRegistration);
  const savedWorker = savedData.workerProfile;

  const [avatarUrl, setAvatarUrl] = useState<string>(savedData.image || '');
  const [fullName, setFullName] = useState(
    savedWorker?.firstName
      ? `${savedWorker.firstName} ${savedWorker.lastName || ''}`.trim()
      : '',
  );
  const [jobTitle, setJobTitle] = useState(savedWorker?.jobTitle || '');
  const [bio, setBio] = useState(savedWorker?.bio || '');

  const [errors, setErrors] = useState<{
    fullName?: string;
    jobTitle?: string;
    bio?: string;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (fullName.trim().length < 4) {
      newErrors.fullName = v.name_min;
    }

    if (!jobTitle.trim()) {
      newErrors.jobTitle = v.required;
    }

    if (bio.trim().length < 10) {
      newErrors.bio = v.bio_min;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextAction = (e?: React.FormEvent) => {
    e?.preventDefault();

    if (!validate()) return;

    const trimmedName = fullName.trim();
    const firstSpaceIndex = trimmedName.indexOf(' ');
    let firstName = trimmedName;
    let lastName = '';

    if (firstSpaceIndex !== -1) {
      firstName = trimmedName.substring(0, firstSpaceIndex);
      lastName = trimmedName.substring(firstSpaceIndex + 1);
    }

    dispatch(
      updateUserData({
        image: avatarUrl,
        workerProfile: {
          ...savedWorker,
          firstName,
          lastName,
          jobTitle: jobTitle.trim(),
          bio: bio.trim(),
        },
      }),
    );
    onNext();
  };

  return (
    <Form>
      <FormBody>
        <AvatarUpload initialImage={avatarUrl} onImageChange={setAvatarUrl} />

        <FormInput
          label={dict.fullNameLabel}
          placeholder={dict.fullNamePlaceholder}
          required
          value={fullName}
          error={errors.fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
          }}
        />

        <FormInput
          label={dict.jobTitleLabel}
          placeholder={dict.jobTitlePlaceholder}
          required
          value={jobTitle}
          error={errors.jobTitle}
          onChange={(e) => {
            setJobTitle(e.target.value);
            if (errors.jobTitle) setErrors({ ...errors, jobTitle: undefined });
          }}
        />

        <FormInput
          label={dict.bioLabel}
          placeholder={dict.bioPlaceholder}
          required
          multiline
          value={bio}
          error={errors.bio}
          onChange={(e) => {
            setBio(e.target.value);
            if (errors.bio) setErrors({ ...errors, bio: undefined });
          }}
        />
      </FormBody>

      <FormFooter>
        <FormBTN
          text={dict.prev}
          type="button"
          onClick={onPrev}
          variant="ghost"
        />
        <FormBTN
          text={dict.next}
          type="button"
          onClick={handleNextAction}
          variant="primary"
        />
      </FormFooter>
    </Form>
  );
}
