import PostLoginLayout from '@/components/layouts/PostLoginLayout';
import Loading from '@/components/shared/Loading';
import { ReactNode, Suspense } from 'react';

interface ProtectedLayoutProps {
  children: ReactNode;
}

const ProtectedLayout = async ({ children }: ProtectedLayoutProps) => {
  return (
    <PostLoginLayout>
      <Suspense
        fallback={
          <div className="flex flex-auto flex-col h-full">
            <Loading loading={true} />
          </div>
        }
      >
        {children}
      </Suspense>
    </PostLoginLayout>
  );
};

export default ProtectedLayout;
