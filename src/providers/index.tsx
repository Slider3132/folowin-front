'use client';

import { createQueryClient } from '@/configs/react-query';
import { QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

const ClientProviders = ({ children }: { children: React.ReactNode }) => {
  const [client] = useState(createQueryClient);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
};

export default ClientProviders;
