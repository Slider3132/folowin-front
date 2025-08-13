import NavToggle from '@/components/shared/NavToggle';
import Drawer from '@/components/ui/Drawer';
import appConfig from '@/configs/app.config';
import { DIR_RTL } from '@/constants/theme.constant';
import { useAuthUser } from '@/queries/user/queries';
import withHeaderItem, {
  WithHeaderItemProps,
} from '@/utils/hoc/withHeaderItem';
import useNavigation from '@/utils/hooks/useNavigation';
import useTheme from '@/utils/hooks/useTheme';
import queryRoute from '@/utils/queryRoute';
import classNames from 'classnames';
import { usePathname } from 'next/navigation';
import { Suspense, lazy, useState } from 'react';

const VerticalMenuContent = lazy(
  () => import('@/components/template/VerticalMenuContent')
);

type MobileNavToggleProps = {
  toggled?: boolean;
};

type MobileNavProps = {
  translationSetup?: boolean;
};

const MobileNavToggle = withHeaderItem<
  MobileNavToggleProps & WithHeaderItemProps
>(NavToggle);

const MobileNav = ({
  translationSetup = appConfig.activeNavTranslation,
}: MobileNavProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenDrawer = () => {
    setIsOpen(true);
  };

  const handleDrawerClose = () => {
    setIsOpen(false);
  };

  const pathname = usePathname();

  const route = queryRoute(pathname);

  const currentRouteKey = route?.key || '';

  const direction = useTheme((state) => state.direction);

  const { data: user, isLoading, isError } = useAuthUser();

  const { navigationTree } = useNavigation();

  return (
    <>
      <div className="text-2xl block lg:hidden" onClick={handleOpenDrawer}>
        <MobileNavToggle toggled={isOpen} />
      </div>
      <Drawer
        title="Navigation"
        isOpen={isOpen}
        bodyClass={classNames('p-0')}
        width={330}
        placement={direction === DIR_RTL ? 'right' : 'left'}
        onClose={handleDrawerClose}
        onRequestClose={handleDrawerClose}
      >
        <Suspense fallback={<></>}>
          {isOpen && (
            <VerticalMenuContent
              collapsed={false}
              navigationTree={navigationTree}
              routeKey={currentRouteKey}
              userAuthority={user?.authority || []}
              translationSetup={translationSetup}
              direction={direction}
              onMenuItemClick={handleDrawerClose}
            />
          )}
        </Suspense>
      </Drawer>
    </>
  );
};

export default MobileNav;
