'use client';

import type { NavigationTree } from '@/types/navigation';
import { createContext } from 'react';

type Navigation = {
  navigationTree: NavigationTree[];
};

const NavigationContext = createContext<Navigation>({
  navigationTree: [],
});

export default NavigationContext;
