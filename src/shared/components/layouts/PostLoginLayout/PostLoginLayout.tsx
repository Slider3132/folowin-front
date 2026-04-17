'use client';

import PageContainer from '$components/template/PageContainer';
import useTheme from '$hooks/useTheme';
import queryRoute from '$utils/queryRoute';
import {
  LAYOUT_BLANK,
  LAYOUT_COLLAPSIBLE_SIDE,
  LAYOUT_CONTENT_OVERLAY,
  LAYOUT_FRAMELESS_SIDE,
  LAYOUT_STACKED_SIDE,
  LAYOUT_TOP_BAR_CLASSIC,
} from '@/constants/theme.constant';
import type { CommonProps } from '@/types/common';
import type { LayoutType } from '@/types/theme';
import { usePathname } from 'next/navigation';
import { lazy, Suspense } from 'react';
import Loading from '$components/shared/Loading';

// Динамический импорт компонентов layout для уменьшения начального бандла
const Blank = lazy(() => import('./components/Blank'));
const CollapsibleSide = lazy(() => import('./components/CollapsibleSide'));
const ContentOverlay = lazy(() => import('./components/ContentOverlay'));
const FrameLessSide = lazy(() => import('./components/FrameLessSide'));
const StackedSide = lazy(() => import('./components/StackedSide'));
const TopBarClassic = lazy(() => import('./components/TopBarClassic'));

interface PostLoginLayoutProps extends CommonProps {
  layoutType: LayoutType;
}

const Layout = ({ children, layoutType }: PostLoginLayoutProps) => {
  const content = (() => {
    switch (layoutType) {
      case LAYOUT_COLLAPSIBLE_SIDE:
        return <CollapsibleSide>{children}</CollapsibleSide>;
      case LAYOUT_STACKED_SIDE:
        return <StackedSide>{children}</StackedSide>;
      case LAYOUT_TOP_BAR_CLASSIC:
        return <TopBarClassic>{children}</TopBarClassic>;
      case LAYOUT_FRAMELESS_SIDE:
        return <FrameLessSide>{children}</FrameLessSide>;
      case LAYOUT_CONTENT_OVERLAY:
        return <ContentOverlay>{children}</ContentOverlay>;
      case LAYOUT_BLANK:
        return <Blank>{children}</Blank>;
      default:
        return <>{children}</>;
    }
  })();

  return (
    <Suspense
      fallback={
        <div className="flex flex-auto flex-col h-full">
          <Loading loading={true} />
        </div>
      }
    >
      {content}
    </Suspense>
  );
};

const PostLoginLayout = ({ children }: CommonProps) => {
  const layoutType = useTheme((state) => state.layout.type);

  const pathname = usePathname();

  const route = queryRoute(pathname);

  return (
    <Layout layoutType={route?.meta?.layout ? route?.meta?.layout : layoutType}>
      <PageContainer {...route?.meta}>{children}</PageContainer>
    </Layout>
  );
};

export default PostLoginLayout;
