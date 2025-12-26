import { memo } from 'react';
import type { FC,ReactNode } from 'react';
import { useParams } from 'react-router-dom';
import Content from './componment/content';
import Comments from './componment/comments';
import { Link } from 'react-router-dom';
import { DetailWrapper,BackButton } from './style';

interface IProps {
    children?: ReactNode;
}

const Detail: FC<IProps> = memo(() => {
    const { id } = useParams<{ id: string }>();

    return (
    <>
        <BackButton>
            <Link to="/">Back</Link>
        </BackButton>
        <DetailWrapper>
            <Content articleId={Number(id)} />
            <Comments articleId={Number(id)} />
        </DetailWrapper>
    </>
    );
});

export default Detail;