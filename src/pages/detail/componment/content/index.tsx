import { memo } from 'react';
import type { FC,ReactNode } from 'react';
import { useAppSelector } from '../../../../store';
interface IProps {
    children?: ReactNode;
    articleId?: number;
}

const Content: FC<IProps> = memo((props) => {
    const { articleId } = props;
    const article = useAppSelector((state) =>
        state.aticles.list.find((item) => item.id === Number(articleId))
    );
    return (
        article ? (
            <div>
                <h1>{article.title}</h1>
                <p>{article.body}</p>
                <p>{article.body}</p>
                <p>{article.body}</p>
                <p>{article.body}</p>
                <p>{article.body}</p>
            </div>
        ) : (
            <div>Article not found</div>
        )
    );
});

export default Content;