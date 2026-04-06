'use client';

import { useDispatch, useSelector } from 'react-redux';
import { updateUserData } from '@/redux/features/auth-registration-slice';
import { RootState } from '@/redux/store';
import { AccountType } from '@/constants/enums';
import dict from '@/dictionaries/ar.json';

import Form from '../form';
import FormHeader from '../form/form-header';
import FormBody from '../form/form-body';
import FormFooter from '../form/form-footer';
import FormBTN from '../form/form-btn';
import SelectionGroup from '../form/selection-group';

const { accountType: dictAccount, common } = dict.auth.register;

interface StepAccountTypeProps {
  onNext: () => void;
  onPrev: () => void;
}

export default function StepAccountType({
  onNext,
  onPrev,
}: StepAccountTypeProps) {
  const dispatch = useDispatch();

  const selected = useSelector(
    (state: RootState) => state.authRegistration.accountType,
  ) as AccountType | null;

  const options = [
    {
      id: AccountType.WORKER,
      label: dictAccount.worker,
      icon: '/images/worker.svg',
    },
    {
      id: AccountType.CUSTOMER,
      label: dictAccount.customer,
      icon: '/images/customer.svg',
    },
  ];

  const handleSelect = (val: AccountType) => {
    dispatch(updateUserData({ accountType: val }));
  };

  const handleNext = () => {
    if (selected) {
      onNext();
    }
  };

  return (
    <Form>
      <FormHeader />

      <FormBody>
        <SelectionGroup<AccountType>
          title={dictAccount.title}
          description={dictAccount.description}
          value={selected}
          onChange={handleSelect}
          options={options}
        />
      </FormBody>

      <FormFooter>
        <FormBTN
          text={common.back}
          type="button"
          variant="ghost"
          onClick={onPrev}
        />
        <FormBTN
          text={common.next}
          onClick={handleNext}
          disabled={!selected}
          variant="primary"
          type="button"
        />
      </FormFooter>
    </Form>
  );
}
