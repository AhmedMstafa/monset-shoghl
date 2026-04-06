'use client';

import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/redux/store';

import Form from '../form';
import FormHeader from '../form/form-header';
import FormBody from '../form/form-body';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import FormInput from '../form/form-input';
import FormLabel from '../form/form-label';
import FileUploadGroup from '../form/file-upload-group';

import { addPortfolioImage } from '@/redux/features/auth-registration-slice';
import { auth as authDict } from '@/dictionaries/ar.json';

const dict = authDict.register.stepCompanyInfo;

interface StepCompanyInfoProps {
  onNext: () => void;
  onPrev: () => void;
  onSkip: () => void;
}

export default function StepCompanyInfo({
  onNext,
  onPrev,
}: StepCompanyInfoProps) {
  const dispatch = useDispatch();

  const savedCompany = useSelector(
    (state: RootState) => state.authRegistration.companyDetails,
  );

  const [commercialId, setCommercialId] = useState(
    savedCompany?.commercialRecordNumber || '',
  );
  const [nationality, setNationality] = useState(
    savedCompany?.nationality || '',
  );

  const [attachmentUrls, setAttachmentUrls] = useState<string[]>([]);

  const handleNextAction = () => {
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

        <FormInput
          label={dict.commercialIdLabel}
          placeholder={dict.commercialIdPlaceholder}
          value={commercialId}
          onChange={(e) => setCommercialId(e.target.value)}
        />

        <FormInput
          label={dict.nationalityLabel}
          placeholder={dict.nationalityPlaceholder}
          value={nationality}
          onChange={(e) => setNationality(e.target.value)}
        />

        <FileUploadGroup
          label={dict.attachmentsLabel}
          onUrlsChange={setAttachmentUrls}
        />
      </FormBody>

      <FormFooter>
        <FormBTN
          text={dict.prev}
          onClick={onPrev}
          variant="ghost"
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
