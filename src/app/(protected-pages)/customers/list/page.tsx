import { PageProps } from '@/types/common';

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;

  return null;
}
