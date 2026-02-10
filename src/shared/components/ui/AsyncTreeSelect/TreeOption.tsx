import React, { MouseEvent } from 'react';
import { components, OptionProps as ReactSelectOptionProps } from 'react-select';
import { HiChevronRight, HiChevronDown } from 'react-icons/hi';
import classNames from 'classnames';

export interface TreeOptionData {
  value: string;
  label: string;
  depth: number;
  hasChildren: boolean;
  isExpanded?: boolean;
  isLoading?: boolean;
  [key: string]: any;
}

interface TreeOptionProps extends ReactSelectOptionProps<TreeOptionData> {
  data: TreeOptionData;
  onToggleExpand: (data: TreeOptionData, e: MouseEvent) => void;
}

const TreeOption = (props: TreeOptionProps) => {
  const { data, onToggleExpand } = props;
  const { depth, hasChildren, isExpanded, isLoading } = data;

  const handleToggle = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleExpand(data, e);
  };

  return (
    <div style={{ paddingLeft: `${depth * 20}px` }}>
      <components.Option {...props}>
        <div className="flex items-center gap-1">
          {hasChildren ? (
            <div
              className={classNames(
                "cursor-pointer p-1 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors",
                isLoading && "animate-pulse"
              )}
              onClick={handleToggle}
              onMouseDown={(e) => {
                  // Prevent select focus/close logic
                  e.preventDefault();
                  e.stopPropagation();
              }}
            >
              {isLoading ? (
                  <div className="w-3 h-3 rounded-full border-2 border-gray-400 border-t-transparent animate-spin" />
              ) : isExpanded ? (
                <HiChevronDown className="text-gray-500" />
              ) : (
                <HiChevronRight className="text-gray-500" />
              )}
            </div>
          ) : (
            <div className="w-5" /> // Spacer for alignment
          )}
          <span>{props.label}</span>
        </div>
      </components.Option>
    </div>
  );
};

export default TreeOption;
