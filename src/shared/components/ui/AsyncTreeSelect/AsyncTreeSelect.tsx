import { Select, Spinner } from '$components/ui';
import classNames from 'classnames';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HiCheck, HiChevronDown, HiChevronRight } from 'react-icons/hi';
import { InputActionMeta } from 'react-select';

// Import Types

// Define Tree Option Interface
export interface TreeOptionData {
  value: string;
  label: string;
  depth: number;
  hasChildren: boolean;
  isExpanded?: boolean;
  isLoading?: boolean;
  isLoaded?: boolean; // Children loaded
  parentValue?: string | null;
  [key: string]: any;
}

// Custom Tree Option Component
const TreeOption = (props: any) => {
  const { data, innerProps, isSelected } = props;
  const { depth, hasChildren, isExpanded, isLoading, onToggleExpand } = data;

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleExpand && hasChildren) {
        onToggleExpand(data);
    }
  };

  return (
    <div
      {...innerProps}
      className={classNames(
        'select-option flex items-center px-4 py-2 cursor-pointer transition-all duration-150',
        isSelected 
          ? 'bg-primary-subtle text-primary font-semibold' 
          : 'hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-200',
        'select-none group'
      )}
      style={{ paddingLeft: `${(depth * 20) + 12}px` }}
    >
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {hasChildren ? (
          <div
            className={classNames(
              "flex items-center justify-center w-6 h-6 rounded-md cursor-pointer shrink-0 transition-colors",
              isExpanded ? "bg-gray-200 dark:bg-gray-700" : "hover:bg-gray-200 dark:hover:bg-gray-700"
            )}
            onClick={handleToggle}
            onMouseDown={(e) => {
                 e.preventDefault();
                 e.stopPropagation();
            }}
          >
            {isLoading ? (
               <Spinner className="w-3.5 h-3.5 text-primary" />
            ) : isExpanded ? (
              <HiChevronDown className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            ) : (
              <HiChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-400 group-hover:translate-x-0.5 transition-transform" />
            )}
          </div>
        ) : (
          <div className="w-6 shrink-0" />
        )}
        <span className="truncate text-[13px]">{data.label}</span>
      </div>
      {isSelected && <HiCheck className="w-4 h-4 text-primary shrink-0" />}
    </div>
  );
};

export interface AsyncTreeSelectProps {
  loadRoots: (params: { page: number; search: string }) => Promise<{ options: TreeOptionData[]; hasMore: boolean }>;
  loadChildren: (parentId: string) => Promise<TreeOptionData[]>;
  loadCategoryPath?: (categoryId: string) => Promise<TreeOptionData[]>;
  value?: string | null;
  onChange?: (value: string | null) => void;
  placeholder?: string;
  defaultOptions?: boolean;
  cacheOptions?: boolean;
  isDisabled?: boolean;
  defaultParent?: TreeOptionData | null; // Initial parent object to display nicely
}

const AsyncTreeSelect = ({
  loadRoots,
  loadChildren,
  loadCategoryPath,
  value,
  onChange,
  placeholder,
  defaultParent,
  isDisabled,
}: AsyncTreeSelectProps) => {
  const [options, setOptions] = useState<TreeOptionData[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedOptionCache, setSelectedOptionCache] = useState<TreeOptionData | null>(null);
  
  // Keep track of loaded children to avoid re-fetching
  const loadedChildrenRef = useRef<Set<string>>(new Set());
  
  // Use refs to store latest callbacks to avoid dependency issues
  const loadRootsRef = useRef(loadRoots);
  const loadChildrenRef = useRef(loadChildren);
  
  // Update refs when props change
  useEffect(() => {
    loadRootsRef.current = loadRoots;
  }, [loadRoots]);
  
  useEffect(() => {
    loadChildrenRef.current = loadChildren;
  }, [loadChildren]);

  const fetchRoots = useCallback(async (p: number, s: string, reset = false) => {
    setLoading(true);
    try {
      const res = await loadRootsRef.current({ page: p, search: s });
      setOptions(prev => reset ? res.options : [...prev, ...res.options]);
      setHasMore(res.hasMore);
      setPage(p);
    } catch (error) {
      console.error("Failed to load roots", error);
    } finally {
      setLoading(false);
    }
  }, []); // Empty deps - using ref instead

  // Initial load
  useEffect(() => {
    fetchRoots(1, '', true);
  }, [fetchRoots]);

  // Handle Search
  const handleInputChange = (newValue: string, actionMeta: InputActionMeta) => {
    if (actionMeta.action !== 'input-blur' && actionMeta.action !== 'menu-close') {
        setSearch(newValue);
        setPage(1);
        fetchRoots(1, newValue, true);
    }
  };

  // Handle Scroll to Bottom
  const handleScrollToBottom = () => {
    if (!loading && hasMore) {
      fetchRoots(page + 1, search, false);
    }
  };

  // Handle Expand/Collapse
  const handleToggleExpand = async (node: TreeOptionData) => {
    if (node.isLoading) return;

    // Toggle expansion state
    const newOptions = [...options];
    const index = newOptions.findIndex(o => o.value === node.value);
    if (index === -1) return;

    const currentNode = newOptions[index];

    if (currentNode.isExpanded) {
      // Collapse: Hide all descendants
      let removeCount = 0;
      for (let i = index + 1; i < newOptions.length; i++) {
        if (newOptions[i].depth > currentNode.depth) {
            removeCount++;
        } else {
            break;
        }
      }
      
      // Remove descendants
      newOptions.splice(index + 1, removeCount);
      currentNode.isExpanded = false;
      setOptions(newOptions);
    } else {
      // Expand
      currentNode.isExpanded = true;
      currentNode.isLoading = true;
      setOptions([...newOptions]);

      try {
        const children = await loadChildrenRef.current(currentNode.value);
        
        if (!children || children.length === 0) {
            // No children available, remove expander
            setOptions(prev => {
                const next = [...prev];
                const idx = next.findIndex(o => o.value === node.value);
                if (idx !== -1) {
                    next[idx].isLoading = false;
                    next[idx].isExpanded = false;
                    next[idx].hasChildren = false; // Update to show no children
                }
                return next;
            });
            return;
        }

        // Format children
        const formattedChildren = children.map(c => ({
            ...c,
            depth: currentNode.depth + 1,
            parentValue: currentNode.value
        }));

        // Insert at index + 1
        setOptions(prev => {
           const next = [...prev];
           const idx = next.findIndex(o => o.value === node.value);
           if (idx !== -1) {
               next[idx].isExpanded = true;
               next[idx].isLoading = false;
               next.splice(idx + 1, 0, ...formattedChildren);
           }
           return next;
        });

      } catch (err) {
        setOptions(prev => {
            const next = [...prev];
            const idx = next.findIndex(o => o.value === node.value);
            if (idx !== -1) {
                next[idx].isLoading = false;
                next[idx].isExpanded = false; // Revert
            }
            return next;
        });
        console.error("Failed to load children", err);
      }
    }
  };

  // Enhance options with handler
  const enhancedOptions = options.map(o => ({
      ...o,
      onToggleExpand: handleToggleExpand
  }));

  // Update cache when defaultParent changes and matches current value
  useEffect(() => {
    if (value && defaultParent && defaultParent.value === value && !selectedOptionCache) {
      setSelectedOptionCache(defaultParent);
    }
  }, [value, defaultParent, selectedOptionCache]);

  // Clear cache when value is cleared
  useEffect(() => {
    if (!value && selectedOptionCache) {
      setSelectedOptionCache(null);
    }
  }, [value, selectedOptionCache]);

  // Auto-expand tree to selected category on mount or value change
  useEffect(() => {
    let isMounted = true;

    const expandToSelected = async () => {
      if (!value || !loadCategoryPath) return;
      
      try {
        setLoading(true);
        // 1. Fetch path from root to selected category
        const path = await loadCategoryPath(value);
        
        if (!path || path.length === 0) {
            setLoading(false);
            return;
        }

        // 2. Fetch initial roots to start building the tree
        // We always rebuild from scratch to ensure consistency
        const rootsRes = await loadRootsRef.current({ page: 1, search: '' });
        let currentOptions = [...rootsRes.options];

        // 3. Iterate through path parents and expand
        // We act on currentOptions in-memory
        for (const pathNode of path.slice(0, -1)) { // All except the selected node itself
             const index = currentOptions.findIndex(o => o.value === pathNode.value);
             
             if (index !== -1) {
                 // Mark as expanded
                 currentOptions[index].isExpanded = true;
                 currentOptions[index].isLoading = false; // Ensure it doesn't show spinner

                 // Fetch children
                 const children = await loadChildrenRef.current(pathNode.value);
                 
                 if (children && children.length > 0) {
                     // Format children with correct depth
                     const formattedChildren = children.map(c => ({
                         ...c,
                         depth: currentOptions[index].depth + 1,
                         parentValue: pathNode.value
                     }));

                     // Insert children into options array right after parent
                     currentOptions.splice(index + 1, 0, ...formattedChildren);
                 } else {
                     // If no children found despite path saying so, remove expand flag
                      currentOptions[index].isExpanded = false;
                 }
             } else {
                 // Parent not found in current view (could be on page 2 of roots, etc.)
                 // For now, we skip. Improvement: fetch specific missing root?
                 console.warn(`Parent node ${pathNode.label} not found in current options tree.`);
             }
        }

        if (isMounted) {
            setOptions(currentOptions);
        }

      } catch (error) {
        console.error('Failed to expand tree to selected category:', error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    expandToSelected();

    return () => {
        isMounted = false;
    };
  }, [value, loadCategoryPath]); // Re-run when value or loader changes

  // Find selected option object for display
  // Priority: 1) In current options, 2) Cached selection, 3) defaultParent
  const selectedOption = enhancedOptions.find(o => o.value === value) || 
                         selectedOptionCache ||
                         (value && defaultParent && defaultParent.value === value ? defaultParent : null);

  return (
    <Select
        value={selectedOption}
        options={enhancedOptions}
        onInputChange={handleInputChange}
        onMenuScrollToBottom={handleScrollToBottom}
        isLoading={loading}
        isDisabled={isDisabled}
        placeholder={placeholder}
        onChange={(option: any) => {
            // Cache the selected option for display persistence
            if (option) {
              setSelectedOptionCache(option);
            } else {
              setSelectedOptionCache(null);
            }
            if (onChange) onChange(option ? option.value : null);
        }}
        components={{
            Option: TreeOption
        }}
        getOptionValue={(option: any) => option.value}
        getOptionLabel={(option: any) => option.label}
        filterOption={null} // Disable client-side filtering as we filter on server
        isClearable
    />
  );
};

export default AsyncTreeSelect;
