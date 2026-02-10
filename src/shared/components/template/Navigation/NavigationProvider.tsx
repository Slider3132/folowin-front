'use client';

import NavigationContext from './NavigationContext';

import navigationConfig from '@/configs/navigation.config';
import type { CommonProps } from '@/types/common';
import type { NavigationTree } from '@/types/navigation';
import { useEffect, useState } from 'react';

interface NavigationProviderProps extends CommonProps {
  navigationTree?: NavigationTree[];
}

const NavigationProvider = ({
  navigationTree: initialTree,
  children,
}: NavigationProviderProps) => {
  const [navigationTree, setNavigationTree] = useState<NavigationTree[]>(
    initialTree || navigationConfig
  );

  // Можно добавить загрузку навигации через API если нужно
  useEffect(() => {
    if (!initialTree) {
      // Здесь можно сделать запрос за навигацией
      // Пока используем конфиг по умолчанию
      setNavigationTree(navigationConfig);
    }
  }, [initialTree]);

  return (
    <NavigationContext.Provider value={{ navigationTree }}>
      {children}
    </NavigationContext.Provider>
  );
};

export default NavigationProvider;
