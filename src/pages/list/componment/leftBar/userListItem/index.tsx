import { memo } from 'react';
import type { FC,ReactNode } from 'react';
import { Card, UserName } from './styled';

interface IProps {
    children?: ReactNode;
    userName?: string;
    userEmail?: string;
    onClick?: () => void;
    isSelected?: boolean;
}

const userListItem: FC<IProps> = memo((props) => {
    const { onClick, isSelected }=props;
    const {userName,userEmail}=props;
    return (
        <Card onClick={onClick} isSelected={isSelected}>
            <UserName>{userName}</UserName>
            <div>{userEmail}</div>
        </Card>
    );
});

export default userListItem;