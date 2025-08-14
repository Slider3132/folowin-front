import type { CommonProps } from '@/types/common';
import { HiOutlineMenu, HiOutlineMenuAlt2 } from 'react-icons/hi';

export interface NavToggleProps extends CommonProps {
  toggled?: boolean;
}

const NavToggle = ({ toggled, className }: NavToggleProps) => {
  return (
    <div className={className}>
      {toggled ? <HiOutlineMenu /> : <HiOutlineMenuAlt2 />}
    </div>
  );
};

export default NavToggle;
