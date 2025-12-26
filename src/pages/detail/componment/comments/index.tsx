import { memo, useEffect } from 'react';
import type { FC,ReactNode } from 'react';
import { fetchComments } from '../../../../store/slice/comment';
import { useAppSelector,useAppDispatch } from '../../../../store';
import CommentItem from './commentItem';


interface IProps {
    children?: ReactNode;
    articleId?: number;
}

const Comments: FC<IProps> = memo((prop) => {
    const { articleId } = prop;
    const dispatch= useAppDispatch();

    useEffect(() => {
        if (articleId !== undefined) {
            dispatch(fetchComments(articleId));
        }
    }, [articleId, dispatch]);

    const commentList = useAppSelector((state) => state.comment.list);
    
    return(
        <div>
            <h3>Comments</h3>
            <hr />
            {commentList.map((comment) => (
                <CommentItem 
                    key={comment.id} 
                    email={comment.email} 
                    content={comment.body} 
                />
            ))}
        </div>
    );
});

export default Comments;