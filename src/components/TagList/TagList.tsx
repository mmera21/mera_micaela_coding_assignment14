import React from 'react';
import styled from 'styled-components';
import { TagListProps } from './TagList.types';

const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const Tag = styled.li<{ $bg: string }>`
  background-color: ${(p) => p.$bg};
  color: #5c2a3e;
  border: 2px solid #5c2a3e;
  box-shadow: 2px 2px 0 #5c2a3e;
  padding: 0.25rem 0.6rem;
  font-size: 0.9rem;
`;

const TagList: React.FC<TagListProps> = ({
  items,
  label = 'Tags',
  backgroundColor = '#fde4ec',
}) => (
  <List data-testid="tag-list" aria-label={label}>
    {items.map((item) => (
      <Tag key={item} $bg={backgroundColor}>
        {item}
      </Tag>
    ))}
  </List>
);

export default TagList;
