import { memo } from 'react';
import type { FC,ReactNode } from 'react';
import { CommentBox } from './style';

interface IProps {
    children?: ReactNode;
    email?: string;
    content?: string;
}

const CommentItem: FC<IProps> = memo((props) => {
    const { email, content } = props;
    
    return (
        <CommentBox>
            <p>{email}</p>
            <p>{content}</p>
        </CommentBox>
    );
});

export default CommentItem;