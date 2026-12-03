import React from 'react';
import styled from 'styled-components';
import HeroImage from '../components/HeroImage';
import PixelPanel from '../components/PixelPanel';
import Text from '../components/Text';
import Card from '../components/Card';
import { basicInfo } from '../data/portfolio';

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
`;

const ContactList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;

  a {
    color: #5c2a3e;
    font-weight: bold;
  }
`;

const HomePage: React.FC = () => (
  <>
    <HeroImage
      src="/images/cozy-hero.svg"
      title={`Hi, I'm ${basicInfo.nickname}!`}
      subtitle={basicInfo.tagline}
    />

    <PixelPanel title="Basic information">
      <Text text={basicInfo.about} backgroundColor="transparent" />
      <Grid>
        <Card
          title={basicInfo.name}
          description="Full Stack Web Development student"
          backgroundColor="#fde4ec"
        />
        <Card
          title="Location"
          description="Winnipeg, Manitoba, Canada"
          backgroundColor="#d9ead3"
        />
        <Card
          title="Graduation"
          description="RRC Polytech, April 2027"
          backgroundColor="#fdeed8"
        />
      </Grid>
    </PixelPanel>

    <PixelPanel title="Contact">
      <ContactList>
        <li>
          ✉ <a href={`mailto:${basicInfo.email}`}>{basicInfo.email}</a>
        </li>
        <li>
          ✦{' '}
          <a href={basicInfo.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </li>
        <li>
          ⌂{' '}
          <a href={basicInfo.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        </li>
      </ContactList>
    </PixelPanel>
  </>
);

export default HomePage;
