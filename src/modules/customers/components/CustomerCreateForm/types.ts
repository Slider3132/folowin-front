import { Order } from '$types';
import type { Control, FieldErrors } from 'react-hook-form';

export type OverviewFields = {
  firstName: string;
  lastName: string;
  email: string;
  dialCode: string;
  phoneNumber: string;
  img: string;
};

export type AddressFields = {
  id: string;
  line1: string;
  line2?: string;
  city: string;
  region?: string;
  postalCode?: string;
  countryCode?: string;
  isDefault: boolean;
  placeId?: string;
  lat?: number;
  lng?: number;
};

export type ProfileImageFields = {
  img: string;
};

export type TagsFields = {
  tags: Array<{ value: string; label: string }>;
};

export type AccountField = {
  banAccount?: boolean;
  accountVerified?: boolean;
};

export type ManagerContextFields = {
  id: string;
  name?: string;
  category?: string;
  comment?: string;
  notes?: string;
  extra?: Record<string, any>;
  addresses: AddressFields[];
  orders: Order[];
};

export type CustomerFormSchema = {
  id: string;
  phone: string;
  email?: string;
  user?: string;
  managerContext: {
    id: string;
    name?: string;
    category?: string;
    comment?: string;
    notes?: string;
    extra?: Record<string, any>;
    addresses: AddressFields[];
  };
  orders: Order[];
};

export type FormSectionBaseProps = {
  control: Control<CustomerFormSchema>;
  errors: FieldErrors<CustomerFormSchema>;
};
