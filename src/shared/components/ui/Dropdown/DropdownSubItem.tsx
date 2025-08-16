import type { CommonProps } from '@/types/common';
import isNil from 'lodash/isNil';
import type { ElementType, Ref, RefObject, SyntheticEvent } from 'react';
import { useContext } from 'react';
import { TbChevronLeft, TbChevronRight } from 'react-icons/tb';
import { useConfig } from '../ConfigProvider';
import useUncertainRef from '../hooks/useUncertainRef';
import useUniqueId from '../hooks/useUniqueId';
import MenuItem from '../MenuItem';
import classNames from '../utils/classNames';
import DropdownContext from './context/dropdownContext';

export interface DropdownSubItemSharedProps {
  onClick?: (e: SyntheticEvent) => void;
  onSelect?: (eventKey: string, e: MouseEvent) => void;
  disabled?: boolean;
  eventKey?: string;
}

interface DropdownSubItemProps extends CommonProps, DropdownSubItemSharedProps {
  asElement?: ElementType;
  active?: boolean;
  ref?: Ref<HTMLElement>;
}

const DropdownSubMenu = (props: DropdownSubItemProps) => {
  const {
    asElement: Component = 'li',
    children,
    active: activeProp,
    disabled,
    className,
    style,
    eventKey,
    onSelect,
    ref = null,
    ...rest
  } = props;

  const { direction } = useConfig();

  const dropdown = useContext(DropdownContext);

  const menuitemRef = useUncertainRef<HTMLElement>(
    ref
  ) as RefObject<HTMLElement | null>;
  const menuitemId = useUniqueId('menu-item-');

  const active =
    activeProp ||
    (!isNil(dropdown?.activeKey) && dropdown?.activeKey === eventKey);

  return (
    <ul style={style} className="relative" {...rest}>
      <MenuItem
        ref={menuitemRef}
        disabled={disabled}
        asElement={Component}
        id={menuitemId}
        isActive={active}
        eventKey={eventKey}
        className={classNames('dropdown-submenu-item', className)}
        onSelect={onSelect}
      >
        <span>{children}</span>
        {direction === 'rtl' ? <TbChevronLeft /> : <TbChevronRight />}
      </MenuItem>
    </ul>
  );
};

export default DropdownSubMenu;
