import { memo,useState } from 'react';
import type { FC,ReactNode } from 'react';

import LeftBar from './componment/leftBar';
import RightContent from './componment/rightContent';
import { Container, LeftWrap, RightWrap } from './style';


interface IProps {
    children?: ReactNode;
}

const Pages: FC<IProps> = memo(() => {
    const [seletedUserId, setSeletedUserId] = useState<number>(1);

    return (
    <Container>
        <LeftWrap>
            <LeftBar selectedUserId={seletedUserId} setSelectedUserId={setSeletedUserId} />
        </LeftWrap>
        <RightWrap>
            <RightContent selectedUserId={seletedUserId} />
        </RightWrap>
    </Container>
    );
});

export default Pages;