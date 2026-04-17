'use client';

import Avatar from '$components/ui/Avatar';
import Dropdown from '$components/ui/Dropdown';
import withHeaderItem from '$utils/hoc/withHeaderItem';
import Link from 'next/link';
import { PiSignOutDuotone, PiUserDuotone } from 'react-icons/pi';

import { authRoutes } from '@/configs/routes.config';
import { useSignOut } from '@/modules/auth';
import { useUserProfile } from '@/modules/users';
import { clearAccessToken } from '@/shared/utils';
import { useRouter } from 'next/navigation';
import { useEffect, type JSX } from 'react';

type DropdownList = {
  label: string;
  path: string;
  icon: JSX.Element;
};

const dropdownItemList: DropdownList[] = [];

const _UserDropdown = () => {
  const { data: user, isLoading, isError } = useUserProfile();
  const { push } = useRouter();
  const {
    mutate: signOut,
    isError: isLogoutError,
    isSuccess: isLogoutSuccess,
  } = useSignOut();

  const handleSignOut = async () => {
    await signOut();
  };

  useEffect(() => {
    if (isLogoutError || isLogoutSuccess) {
      clearAccessToken();
      push(authRoutes['/sign-in'].url);
    }
  }, [isLogoutError, isLogoutSuccess]);

  const avatarProps = {
    ...(user?.avatar ? { src: user?.avatar } : { icon: <PiUserDuotone /> }),
  };

  return (
    <Dropdown
      className="flex"
      toggleClassName="flex items-center"
      renderTitle={
        <div className="cursor-pointer flex items-center">
          <Avatar size={32} {...avatarProps} />
        </div>
      }
      placement="bottom-end"
    >
      <Dropdown.Item variant="header">
        <div className="py-2 px-3 flex items-center gap-3">
          <Avatar {...avatarProps} />
          <div>
            <div className="font-bold text-gray-900 dark:text-gray-100">
              {user?.firstName || 'Anonymous'}
            </div>
            <div className="text-xs">{user?.email || 'No email available'}</div>
          </div>
        </div>
      </Dropdown.Item>
      <Dropdown.Item variant="divider" />
      {dropdownItemList.map((item) => (
        <Dropdown.Item key={item.label} eventKey={item.label} className="px-0">
          <Link className="flex h-full w-full px-2" href={item.path}>
            <span className="flex gap-2 items-center w-full">
              <span className="text-xl">{item.icon}</span>
              <span>{item.label}</span>
            </span>
          </Link>
        </Dropdown.Item>
      ))}
      <Dropdown.Item
        eventKey="Sign Out"
        className="gap-2"
        onClick={handleSignOut}
      >
        <span className="text-xl">
          <PiSignOutDuotone />
        </span>
        <span>Sign Out</span>
      </Dropdown.Item>
    </Dropdown>
  );
};

const UserDropdown = withHeaderItem(_UserDropdown);

export default UserDropdown;
