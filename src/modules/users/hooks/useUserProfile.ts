import { useQuery } from '@tanstack/react-query';
import { userQueryOptions } from '../queries/options';

export const useUserProfile = () => {
  return useQuery(userQueryOptions.profile());
};
