'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

import Form from '../form';
import FormBody from '../form/form-body';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import FormInput from '../form/form-input';
import FormLabel from '../form/form-label';
import AvatarUpload from '../form/avatar-upload';

import { updateUserData } from '@/redux/features/auth-registration-slice';
import { auth as authDict } from '@/dictionaries/ar.json';

const dict = authDict.register.stepCompanyBio;
const v = authDict.register.validations;

interface StepCompanyBioProps {
  onNext: () => void;
  onPrev: () => void;
}

export default function StepCompanyBio({
  onNext,
  onPrev,
}: StepCompanyBioProps) {
  const dispatch = useDispatch();

  const {
    image: savedImage,
    companyDetails: savedCompany,
    location,
  } = useSelector((state: RootState) => state.authRegistration);

  const [image, setImage] = useState<string | undefined>(
    savedImage || undefined,
  );
  const [companyName, setCompanyName] = useState(
    savedCompany?.companyName || '',
  );
  const [shortDescription, setShortDescription] = useState(
    savedCompany?.shortDescription || '',
  );
  const [about, setAbout] = useState(savedCompany?.about || '');

  const [errors, setErrors] = useState<{
    companyName?: string;
    shortDescription?: string;
    about?: string;
  }>({});

  const validate = () => {
    const newErrors: typeof errors = {};

    if (companyName.trim().length < 3) {
      newErrors.companyName = v.required;
    }

    if (shortDescription.trim().length < 5) {
      newErrors.shortDescription = v.required;
    }

    if (about.trim().length < 10) {
      newErrors.about = v.bio_min;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextAction = () => {
    if (!validate()) return;

    dispatch(
      updateUserData({
        image: image,
        companyDetails: {
          ...savedCompany,
          companyName: companyName.trim(),
          shortDescription: shortDescription.trim(),
          about: about.trim(),
          nationality: location?.country,
        },
      }),
    );

    onNext();
  };

  return (
    <Form>
      <FormBody>
        <AvatarUpload initialImage={image} onImageChange={setImage} />

        <FormLabel className="mt-4" subtitle={dict.subtitle}>
          {dict.title}
        </FormLabel>

        <FormInput
          label={dict.companyNameLabel}
          placeholder={dict.companyNamePlaceholder}
          required
          value={companyName}
          error={errors.companyName}
          onChange={(e) => {
            setCompanyName(e.target.value);
            if (errors.companyName)
              setErrors({ ...errors, companyName: undefined });
          }}
        />

        <FormInput
          label={dict.shortDescriptionLabel}
          placeholder={dict.shortDescriptionPlaceholder}
          required
          value={shortDescription}
          error={errors.shortDescription}
          onChange={(e) => {
            setShortDescription(e.target.value);
            if (errors.shortDescription)
              setErrors({ ...errors, shortDescription: undefined });
          }}
        />

        <FormInput
          label={dict.aboutLabel}
          placeholder={dict.aboutPlaceholder}
          required
          multiline
          value={about}
          error={errors.about}
          onChange={(e) => {
            setAbout(e.target.value);
            if (errors.about) setErrors({ ...errors, about: undefined });
          }}
        />
      </FormBody>

      <FormFooter>
        <FormBTN
          type="button"
          text={dict.prev}
          onClick={onPrev}
          variant="ghost"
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
