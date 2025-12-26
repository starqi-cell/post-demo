import styled from 'styled-components';

export const DetailWrapper = styled.div`
  align-items: flex-start; 
  text-align: left;        
  width: 100%;
  height: 100%;
`;

export const BackButton = styled.div`
  position: absolute; 
  top: 20px;          
  left: 240px;              
  display: inline-block;
  border: 1px solid #000000ff;
  padding: 4px 12px;
  cursor: pointer;
  a {
    text-decoration: none;
    color: inherit;
    &:before { content: '< '; }
  }
`;