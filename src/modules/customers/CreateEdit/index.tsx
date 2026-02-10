'use client';
import { useState } from 'react';

import { ConfirmDialog, Container } from '@/shared/components/shared';
import { Button, Notification, toast } from '@/shared/components/ui';

import { useCreateCustomer } from '../hooks/useCreateCustomer';
import { useCustomer } from '../hooks/useCustomer';
import { useUpdateCustomer } from '../hooks/useUpdateCustomer';

import { useParams, useRouter } from 'next/navigation';
import { TbTrash } from 'react-icons/tb';
import { CustomerForm } from './components/CustomerForm';
import { CustomerFormSchema } from './types';

const defaultValues: CustomerFormSchema = {
  phone: '',
  dialCode: '+38',
  phoneNumber: '',
  email: '',
  managerContext: {
    firstName: '',
    lastName: '',
    category: '',
    comment: '',
    notes: '',
    extra: {},
    addresses: [],
  },
};

const CustomerCreateEdit = () => {
  const router = useRouter();
  const { id } = useParams();
  const { data: customer, isLoading, error } = useCustomer(id as string);
  const { mutateAsync: onCreate, isPending: isCreating } = useCreateCustomer();
  const { mutateAsync: onUpdate, isPending: isUpdating } = useUpdateCustomer();

  const [discardConfirmationOpen, setDiscardConfirmationOpen] = useState(false);

  const handleFormSubmit = async (values: CustomerFormSchema) => {
    try {
      if (id) {
        await onUpdate({
          id: id as string,
          data: values,
        });
        toast.push(
          <Notification type="success">Customer updated!</Notification>,
          {
            placement: 'top-center',
          }
        );
      } else {
        await onCreate(values);
        toast.push(
          <Notification type="success">Customer created!</Notification>,
          {
            placement: 'top-center',
          }
        );
      }
      router.push('/concepts/customers/customer-list');
    } catch (err) {
      toast.push(
        <Notification type="danger">
          Ошибка при сохранении данных!
        </Notification>,
        {
          placement: 'top-center',
        }
      );
    }
  };

  const handleConfirmDiscard = () => {
    setDiscardConfirmationOpen(true);
    toast.push(<Notification type="success">Customer discardd!</Notification>, {
      placement: 'top-center',
    });
    router.push('/concepts/customers/customer-list');
  };

  const handleDiscard = () => {
    setDiscardConfirmationOpen(true);
  };

  const handleCancel = () => {
    setDiscardConfirmationOpen(false);
  };

  if (isLoading) {
    return <div>Загрузка...</div>;
  }

  if (error) {
    return <div>Ошибка: {error.message}</div>;
  }

  return (
    <>
      <ConfirmDialog
        isOpen={discardConfirmationOpen}
        type="danger"
        title="Discard changes"
        onClose={handleCancel}
        onRequestClose={handleCancel}
        onCancel={handleCancel}
        onConfirm={handleConfirmDiscard}
      >
        <p>
          Are you sure you want discard this? This action can&apos;t be
          undo.{' '}
        </p>
      </ConfirmDialog>
      <CustomerForm
        mode={id ? 'edit' : 'create'}
        defaultValues={
          (customer as Partial<CustomerFormSchema>) || defaultValues
        }
        onSubmit={handleFormSubmit}
      >
        <Container>
          <div className="flex items-center justify-between px-8">
            <span></span>
            <div className="flex items-center">
              <Button
                className="ltr:mr-3 rtl:ml-3"
                type="button"
                customColorClass={() =>
                  'border-error ring-1 ring-error text-error hover:border-error hover:ring-error hover:text-error bg-transparent'
                }
                icon={<TbTrash />}
                onClick={handleDiscard}
              >
                Discard
              </Button>
              <Button
                variant="solid"
                type="submit"
                loading={isCreating || isUpdating}
              >
                Create
              </Button>
            </div>
          </div>
        </Container>
      </CustomerForm>
    </>
  );
};

export default CustomerCreateEdit;
