'use client';

import { createQueryClient } from '@/lib/react-query';
import { QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

const AddProviders = ({ children }: { children: React.ReactNode }) => {
  const [client] = useState(createQueryClient);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

export default AddProviders;
