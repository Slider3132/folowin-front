'use client';

import Switcher from '@/components/ui/Switcher';
import useTheme from '@/hooks/useTheme';

const ModeSwitcher = () => {
  const mode = useTheme((state) => state.mode);
  const setMode = useTheme((state) => state.setMode);

  const onSwitchChange = (checked: boolean) => {
    setMode(checked ? 'dark' : 'light');
  };

  return (
    <div>
      <Switcher defaultChecked={mode === 'dark'} onChange={onSwitchChange} />
    </div>
  );
};

export default ModeSwitcher;
