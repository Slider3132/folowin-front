'use client';

import { Card } from '@/shared/components/ui';
import { Controller } from 'react-hook-form';
import type { FormSectionBaseProps } from './types';

type AccountSectionProps = FormSectionBaseProps;

const AccountSection = ({ control }: AccountSectionProps) => {
  return (
    <Card>
      <h4>Account</h4>
      <div className="mt-6"></div>
    </Card>
  );
};

export default AccountSection;
