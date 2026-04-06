'use client';

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

import Form from '../form';
import FormHeader from '../form/form-header';
import FormBody from '../form/form-body';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import FormInput from '../form/form-input';
import GenderSelector from '../form/gender-selector';
import FileUploadGroup from '../form/file-upload-group';
import FormLabel from '../form/form-label';

import {
  updateWorkerProfile,
  addPortfolioImage,
} from '@/redux/features/auth-registration-slice';
import { auth as authDict } from '@/dictionaries/ar.json';

const dict = authDict.register.stepIndividualInfo;
const v = authDict.register.validations;

interface StepPersonalInfoProps {
  onNext: () => void;
  onPrev: () => void;
}

export default function StepPersonalInfo({
  onNext,
  onPrev,
}: StepPersonalInfoProps) {
  const dispatch = useDispatch();

  const savedWorker = useSelector(
    (state: RootState) => state.authRegistration.workerProfile,
  );

  const [gender, setGender] = useState<string>(
    savedWorker?.gender?.toLowerCase() || 'male',
  );
  const [idNumber, setIdNumber] = useState(savedWorker?.nationalId || '');
  const [nationality, setNationality] = useState(
    savedWorker?.nationality || '',
  );

  const [attachmentUrls, setAttachmentUrls] = useState<string[]>([]);
  const [errors, setErrors] = useState<{
    nationality?: string;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!nationality.trim()) {
      newErrors.nationality = v.required;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextAction = (e?: React.BaseSyntheticEvent) => {
    if (e && e.preventDefault) e.preventDefault();

    if (!validate()) return;

    dispatch(
      updateWorkerProfile({
        gender: gender.toUpperCase() as 'MALE' | 'FEMALE',
        nationalId: idNumber.trim(),
        nationality: nationality.trim(),
      }),
    );

    if (attachmentUrls.length > 0) {
      attachmentUrls.forEach((url) => {
        dispatch(
          addPortfolioImage({
            url: url,
          }),
        );
      });
    }

    onNext();
  };

  return (
    <Form>
      <FormHeader />

      <FormBody>
        <FormLabel subtitle={dict.subtitle}>{dict.title}</FormLabel>

        <GenderSelector
          value={gender}
          onChange={setGender}
          label={dict.genderLabel}
        />

        <FormInput
          label={dict.idLabel}
          placeholder={dict.idPlaceholder}
          value={idNumber}
          onChange={(e) => setIdNumber(e.target.value)}
        />

        <FormInput
          label={dict.nationalityLabel}
          placeholder={dict.nationalityPlaceholder}
          required
          value={nationality}
          error={errors.nationality}
          onChange={(e) => {
            setNationality(e.target.value);
            if (errors.nationality)
              setErrors({ ...errors, nationality: undefined });
          }}
        />

        <FileUploadGroup
          label={dict.attachmentsLabel}
          onUrlsChange={setAttachmentUrls}
        />
      </FormBody>

      <FormFooter>
        <FormBTN
          text={dict.prev}
          variant="ghost"
          onClick={onPrev}
          type="button"
        />
        <FormBTN
          text={dict.next}
          onClick={handleNextAction}
          variant="primary"
          type="button"
        />
      </FormFooter>
    </Form>
  );
}
