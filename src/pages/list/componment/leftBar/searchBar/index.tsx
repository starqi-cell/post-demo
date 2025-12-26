import { memo } from "react";
import type { ChangeEvent } from "react";
import type { FC } from "react";
import { Input } from "./style";

interface IProps {
  searchText: string;
  setSearchText: (text: string) => void;
}

const SearchBar: FC<IProps> = memo((props) => {
  const { searchText, setSearchText } = props;

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  return (
    <Input
      type="text"
      value={searchText}
      onChange={handleChange}
      placeholder="Search users..."
    />
  );
});

export default SearchBar;
