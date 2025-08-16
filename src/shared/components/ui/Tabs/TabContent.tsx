import type { CommonProps } from '@/types/common';
import classNames from 'classnames';
import type { Ref } from 'react';
import type { TabsValue } from './context';
import { useTabs } from './context';

export interface TabContentProps extends CommonProps {
  ref?: Ref<HTMLDivElement>;
  value: TabsValue;
}

const TabContent = (props: TabContentProps) => {
  const { value, children, className, ref, ...rest } = props;

  const context = useTabs();
  const isSelected = value === context.value;

  const tabContentClass = classNames(
    'tab-content',
    isSelected && 'tab-content-active',
    className
  );

  return (
    <div
      ref={ref}
      role="tabpanel"
      tabIndex={0}
      className={tabContentClass}
      {...rest}
    >
      {isSelected && children}
    </div>
  );
};

export default TabContent;
