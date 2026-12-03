import React from 'react';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { NavBarProps } from './NavBar.types';

const Header = styled.header<{ $bg: string }>`
  background-color: ${(p) => p.$bg};
  border-bottom: 4px solid #5c2a3e;
  position: sticky;
  top: 0;
  z-index: 10;
`;

const Inner = styled.nav`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0.75rem 1rem;
`;

const Brand = styled(NavLink)`
  font-family: 'Press Start 2P', monospace;
  font-size: 0.9rem;
  color: #5c2a3e;
  text-decoration: none;
`;

const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const Item = styled(NavLink)`
  display: inline-block;
  padding: 0.4rem 0.75rem;
  color: #5c2a3e;
  background-color: #fff8ec;
  border: 3px solid #5c2a3e;
  font-weight: bold;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    background-color: #fde4ec;
  }

  &.active {
    background-color: #5c2a3e;
    color: #fff8ec;
  }
`;

const NavBar: React.FC<NavBarProps> = ({
  brand,
  links,
  backgroundColor = '#f4a6c0',
}) => (
  <Header data-testid="nav-bar" $bg={backgroundColor}>
    <Inner aria-label="Main navigation">
      <Brand to="/">{brand}</Brand>
      <Links>
        {links.map((link) => (
          <li key={link.to}>
            <Item to={link.to} end>
              {link.label}
            </Item>
          </li>
        ))}
      </Links>
    </Inner>
  </Header>
);

export default NavBar;
