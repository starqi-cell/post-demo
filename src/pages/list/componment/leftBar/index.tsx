import { useState } from 'react';
import { memo } from 'react';
import type { FC,ReactNode } from 'react';
import { useAppSelector } from '../../../../store';
import UserListItem from './userListItem';
import SearchBar from './searchBar';

interface IProps {
    children?: ReactNode;
    selectedUserId?: number;
    setSelectedUserId?: (id: number) => void;
}

const LeftBar: FC<IProps> = memo((props) => {
    const { selectedUserId, setSelectedUserId } = props;
    const [ searchText, setSearchText ] = useState<string>('');

    const userlist=useAppSelector((state) => state.users.list);

    const filteredUserList = userlist.filter((user) =>
        user.name.toLowerCase().includes(searchText.toLowerCase()) ||
        user.email.toLowerCase().includes(searchText.toLowerCase())
    );

    function handleUserClick(id: number) {
        if (setSelectedUserId) {
            setSelectedUserId(id);
        }
    }

    return (
        <div>
            <SearchBar searchText={searchText} setSearchText={setSearchText}/>
            {
                filteredUserList.map((user) => (
                    <UserListItem 
                    key={user.id} 
                    userName={user.name} 
                    userEmail={user.email} 
                    onClick={() => handleUserClick(user.id)} 
                    isSelected={selectedUserId === user.id}/>
                ))
            }
        </div>
    );
});

export default LeftBar;