import VerticalMenuContent from '@/components/template/VerticalMenuContent';
import ScrollBar from '@/components/ui/ScrollBar';
import { DIR_LTR, DIR_RTL, HEADER_HEIGHT } from '@/constants/theme.constant';
import type { NavigationTree } from '@/types/navigation';
import type { Direction } from '@/types/theme';
import classNames from '@/utils/classNames';
import { HiOutlineArrowSmLeft, HiOutlineArrowSmRight } from 'react-icons/hi';

type StackedSideNavSecondaryProps = {
  className?: string;
  title: string;
  menu?: NavigationTree[];
  routeKey: string;
  onCollapse: () => void;
  direction?: Direction;
  translationSetup: boolean;
  userAuthority: string[];
};

const StackedSideNavSecondary = (props: StackedSideNavSecondaryProps) => {
  const {
    className,
    title,
    menu,
    routeKey,
    onCollapse,
    direction,
    translationSetup,
    userAuthority,
    ...rest
  } = props;

  const handleCollpase = () => {
    onCollapse();
  };

  return (
    <div className={classNames('h-full', className)} {...rest}>
      <div
        className={`flex items-center justify-between gap-4 pl-6 pr-4`}
        style={{ height: HEADER_HEIGHT }}
      >
        <h5 className="font-bold">{title}</h5>
        <button type="button" className="close-button" onClick={handleCollpase}>
          {direction === DIR_LTR && <HiOutlineArrowSmLeft />}
          {direction === DIR_RTL && <HiOutlineArrowSmRight />}
        </button>
      </div>
      <ScrollBar autoHide direction={direction}>
        <VerticalMenuContent
          routeKey={routeKey}
          navigationTree={menu}
          translationSetup={translationSetup}
          userAuthority={userAuthority}
        />
      </ScrollBar>
    </div>
  );
};

export default StackedSideNavSecondary;
