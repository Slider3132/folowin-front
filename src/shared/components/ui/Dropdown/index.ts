import type { ForwardRefExoticComponent, RefAttributes } from 'react';
import type { DropdownRef } from './Dropdown';
import _Dropdown, { DropdownProps } from './Dropdown';
import DropdownItem from './DropdownItem';
import DropdownSub from './DropdownSub';

export type { DropdownProps, DropdownRef } from './Dropdown';
export type { DropdownItemProps } from './DropdownItem';
export type { DropdownSubProps as DropdownMenuProps } from './DropdownSub';

type CompoundedComponent = ForwardRefExoticComponent<
  DropdownProps & RefAttributes<DropdownRef>
> & {
  Item: typeof DropdownItem;
  Menu: typeof DropdownSub;
};

const Dropdown = _Dropdown as CompoundedComponent;

Dropdown.Item = DropdownItem;
Dropdown.Menu = DropdownSub;

export { Dropdown };

export default Dropdown;
