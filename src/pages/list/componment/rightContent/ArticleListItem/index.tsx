import { memo } from 'react';
import type { FC,ReactNode } from 'react';
import { Card } from './style';
import { Link } from 'react-router-dom';

interface IProps {
    children?: ReactNode;
    articleTitle?: string;
    articleContent?: string;
    articleId?: number;
}

const ArticleListItem: FC<IProps> = memo((props) => {
    const { articleTitle, articleContent } = props;

    return (
    <Card>
      <h3>{articleTitle}</h3>
      <p>{articleContent}</p>
      <Link to={`/detail/${props.articleId}`}>
        <button style={{ border: '1px solid #000000ff' }}>View Details</button>
      </Link>
    </Card>
    );
});

export default ArticleListItem;