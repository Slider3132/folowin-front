import type { CommonProps } from '@/types/common';
import classNames from 'classnames';
import type { Ref } from 'react';
import { useTabs } from './context';

export type TabListProps = CommonProps & {
  ref?: Ref<HTMLDivElement>;
};

const TabList = (props: TabListProps) => {
  const { className, children, ref, ...rest } = props;

  const { variant } = useTabs();

  const tabListClass = classNames('tab-list', `tab-list-${variant}`, className);

  return (
    <div ref={ref} role="tablist" className={tabListClass} {...rest}>
      {children}
    </div>
  );
};

export default TabList;
