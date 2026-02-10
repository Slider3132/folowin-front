import { ManagerContext, Customer, Address } from '@/types/customers';
import type { Control, FieldErrors } from 'react-hook-form';

export type AddressFields = Partial<Omit<Address, 'id'>> &
  Pick<Address, 'isDefault' | 'city' | 'line1' | 'region'>;

export type ManagerContextFields = Omit<ManagerContext, 'addresses'> & {
  addresses: AddressFields[];
};

export type CustomerFormSchema = Omit<
  Customer,
  'id' | 'orders' | 'user' | 'managerContext' | 'createdAt' | 'updatedAt'
> & {
  managerContext: ManagerContextFields;
  dialCode: string;
  phoneNumber: string;
};

export type FormSectionBaseProps = {
  control: Control<CustomerFormSchema>;
  errors: FieldErrors<CustomerFormSchema>;
};
