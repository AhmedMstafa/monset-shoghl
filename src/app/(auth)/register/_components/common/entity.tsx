'use client';

import { useDispatch, useSelector } from 'react-redux';
import { updateUserData } from '@/redux/features/auth-registration-slice';
import { RootState } from '@/redux/store';
import { EntityType } from '@/constants/enums';
import { auth as authDict } from '@/dictionaries/ar.json';

import Form from '../form';
import FormHeader from '../form/form-header';
import FormBody from '../form/form-body';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import SelectionGroup from '../form/selection-group';

const dict = authDict.register.entity;
const { common } = authDict.register;

export interface StepEntityProps {
  onNext: () => void;
  onPrev: () => void;
}

export default function StepEntityType({ onNext, onPrev }: StepEntityProps) {
  const dispatch = useDispatch();

  const selected = useSelector(
    (state: RootState) => state.authRegistration.entityType,
  ) as EntityType | null;

  const options = [
    {
      id: EntityType.INDIVIDUAL,
      label: dict.individual,
      icon: '/images/worker.svg',
    },
    {
      id: EntityType.COMPANY,
      label: dict.company,
      icon: '/images/customer.svg',
    },
  ];

  const handleSelect = (val: EntityType) => {
    dispatch(updateUserData({ entityType: val }));
  };

  return (
    <Form>
      <FormHeader />

      <FormBody>
        <div className="w-full max-w-[520px] mx-auto">
          <SelectionGroup<EntityType>
            title={dict.title}
            description={dict.description}
            value={selected}
            onChange={handleSelect}
            options={options}
          />
        </div>
      </FormBody>

      <FormFooter>
        <FormBTN
          text={common.back}
          onClick={onPrev}
          type="button"
          variant="ghost"
        />
        <FormBTN
          text={common.next}
          onClick={onNext}
          disabled={!selected}
          variant="primary"
          type="button"
        />
      </FormFooter>
    </Form>
  );
}
