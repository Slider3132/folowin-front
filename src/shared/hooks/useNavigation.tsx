'use client';

import NavigationContext from '$components/template/Navigation/NavigationContext';
import { useContext } from 'react';

const useNavigation = () => {
  const context = useContext(NavigationContext);

  if (context === undefined) {
    throw new Error('useNavigation must be used under a NavigationProvider');
  }

  return context;
};

export default useNavigation;
