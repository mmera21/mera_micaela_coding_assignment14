import React from 'react';
import PixelPanel from '../components/PixelPanel';
import Text from '../components/Text';
import TagList from '../components/TagList';
import { skills } from '../data/portfolio';

const SkillsPage: React.FC = () => (
  <>
    <PixelPanel title="Skills">
      <Text text={skills.description} backgroundColor="transparent" />
    </PixelPanel>

    <PixelPanel title="Languages & frameworks">
      <TagList items={skills.languages} label="Languages and frameworks" />
    </PixelPanel>

    <PixelPanel title="Tools">
      <TagList items={skills.tools} label="Tools" backgroundColor="#d9ead3" />
    </PixelPanel>
  </>
);

export default SkillsPage;
