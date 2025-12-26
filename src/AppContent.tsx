import { memo, Suspense,useEffect } from 'react';
import type { FC,ReactNode } from 'react';
import { useRoutes } from 'react-router-dom';
import routes from './router';
import { useAppDispatch } from './store';
import { fetchAticles } from './store/slice/page';
import { fetchUsers } from './store/slice/user';

interface IProps {
    children?: ReactNode;
}

const AppContent: FC<IProps> = memo(() => {
    const dispatch= useAppDispatch();
    useEffect(() => {
        dispatch(fetchUsers());
        dispatch(fetchAticles());
    }, [dispatch]);
    return (
        <>
         <Suspense fallback={<div>Loading...</div>}>
            {useRoutes(routes)}
         </Suspense>
        </>
    );
});

export default AppContent;