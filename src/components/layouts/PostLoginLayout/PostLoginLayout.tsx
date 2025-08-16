'use client';

import PageContainer from '@/components/template/PageContainer';
import {
  LAYOUT_BLANK,
  LAYOUT_COLLAPSIBLE_SIDE,
  LAYOUT_CONTENT_OVERLAY,
  LAYOUT_FRAMELESS_SIDE,
  LAYOUT_STACKED_SIDE,
  LAYOUT_TOP_BAR_CLASSIC,
} from '@/constants/theme.constant';
import useTheme from '@/hooks/useTheme';
import ClientProviders from '@/providers';
import type { CommonProps } from '@/types/common';
import type { LayoutType } from '@/types/theme';
import queryRoute from '@/utils/queryRoute';
import { usePathname } from 'next/navigation';
import Blank from './components/Blank';
import CollapsibleSide from './components/CollapsibleSide';
import ContentOverlay from './components/ContentOverlay';
import FrameLessSide from './components/FrameLessSide';
import StackedSide from './components/StackedSide';
import TopBarClassic from './components/TopBarClassic';

interface PostLoginLayoutProps extends CommonProps {
  layoutType: LayoutType;
}

const Layout = ({ children, layoutType }: PostLoginLayoutProps) => {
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
};

const PostLoginLayout = ({ children }: CommonProps) => {
  const layoutType = useTheme((state) => state.layout.type);

  const pathname = usePathname();

  const route = queryRoute(pathname);

  return (
    <ClientProviders>
      <Layout
        layoutType={route?.meta?.layout ? route?.meta?.layout : layoutType}
      >
        <PageContainer {...route?.meta}>{children}</PageContainer>
      </Layout>
    </ClientProviders>
  );
};

export default PostLoginLayout;
