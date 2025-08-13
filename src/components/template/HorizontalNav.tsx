'use client';

import appConfig from '@/configs/app.config';
import { useAuthUser } from '@/queries/user/queries';
import useNavigation from '@/utils/hooks/useNavigation';
import queryRoute from '@/utils/queryRoute';
import { usePathname } from 'next/navigation';
import HorizontalMenuContent from './HorizontalMenuContent';

const HorizontalNav = ({
  translationSetup = appConfig.activeNavTranslation,
}: {
  translationSetup?: boolean;
}) => {
  const pathname = usePathname();

  const route = queryRoute(pathname);

  const currentRouteKey = route?.key || '';

  const { data: user, isLoading, isError } = useAuthUser();

  const { navigationTree } = useNavigation();

  return (
    <HorizontalMenuContent
      navigationTree={navigationTree}
      routeKey={currentRouteKey}
      userAuthority={user?.authority || []}
      translationSetup={translationSetup}
    />
  );
};

export default HorizontalNav;
