import { memo } from 'react';
import type { FC,ReactNode } from 'react';
import { useAppSelector } from '../../../../store';
import ArticleListItem from './ArticleListItem';
import { ListWrapper } from './style';

interface IProps {
    children?: ReactNode;
    selectedUserId?: number;
}

const RightContent: FC<IProps> = memo((props) => {

    const data=useAppSelector((state) => state.aticles.list);

    const { selectedUserId } = props;
    const filteredData = selectedUserId
        ? data.filter((article) => article.userId === selectedUserId)
        : data;
    return(
        <ListWrapper>
            {
                filteredData.map((article) => (
                    <ArticleListItem 
                        key={article.id} 
                        articleTitle={article.title} 
                        articleContent={article.body} 
                        articleId={article.id} 
                        />
                ))
            }
        </ListWrapper>
    )
});

export default RightContent;