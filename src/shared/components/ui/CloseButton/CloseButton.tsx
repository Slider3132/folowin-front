import type { CommonProps } from '@/types/common';
import classNames from 'classnames';
import type { ButtonHTMLAttributes, MouseEvent, Ref } from 'react';
import { HiX } from 'react-icons/hi';

export interface CloseButtonProps
  extends CommonProps,
    ButtonHTMLAttributes<HTMLButtonElement> {
  absolute?: boolean;
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  ref?: Ref<HTMLButtonElement>;
  resetDefaultClass?: boolean;
}

const CloseButton = (props: CloseButtonProps) => {
  const { absolute, className, resetDefaultClass, ref, ...rest } = props;
  const closeButtonAbsoluteClass = 'absolute z-10';

  const closeButtonClass = classNames(
    !resetDefaultClass && 'close-button button-press-feedback',
    absolute && closeButtonAbsoluteClass,
    className
  );

  return (
    <button ref={ref} className={closeButtonClass} type="button" {...rest}>
      <HiX />
    </button>
  );
};

export default CloseButton;
