import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import styled from 'styled-components';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import WorkPage from './pages/WorkPage';
import SkillsPage from './pages/SkillsPage';
import ResourcesPage from './pages/ResourcesPage';
import SetupPage from './pages/SetupPage';
import { basicInfo } from './data/portfolio';

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Skills', to: '/skills' },
  { label: 'Resources', to: '/resources' },
  { label: 'Setup', to: '/setup' },
];

const Main = styled.main`
  max-width: 1000px;
  margin: 0 auto;
  padding: 1.5rem 1rem 3rem;
`;

const Footer = styled.footer`
  text-align: center;
  padding: 1.5rem 1rem;
  border-top: 4px solid #5c2a3e;
  background-color: #a8c69f;
  color: #5c2a3e;
`;

export const AppRoutes: React.FC = () => (
  <>
    <NavBar brand={`★ ${basicInfo.name.split(' ')[0]}`} links={navLinks} />
    <Main>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/setup" element={<SetupPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Main>
    <Footer>
      © {new Date().getFullYear()} {basicInfo.name} · Made with React,
      TypeScript and a lot of tea
    </Footer>
  </>
);

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
