import styled from 'styled-components';

interface CardProps {
  isSelected?: boolean;
}

export const Card = styled.div<CardProps>`
  opacity: ${(props) => (props.isSelected ? 0.5 : 1)};
  width: 220px;
  padding: 12px;
  border: 1px solid #000000ff;
  border-radius: 6px;
  margin-bottom: 8px;
`;

export const UserName = styled.div`
  font-weight: bold;
`;

