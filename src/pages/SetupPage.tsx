import React from 'react';
import styled from 'styled-components';
import PixelPanel from '../components/PixelPanel';
import Table from '../components/Table';
import TableHeader from '../components/TableHeader';
import TableRow from '../components/TableRow';
import TableCell from '../components/TableCell';
import TableFooter from '../components/TableFooter';
import { developerSetup, SetupItem } from '../data/portfolio';

const FontSample = styled.pre`
  font-family: Consolas, 'Courier New', monospace;
  font-size: 1rem;
  background-color: #2b1d2e;
  color: #fde4ec;
  border: 4px solid #5c2a3e;
  padding: 1rem;
  overflow-x: auto;
  margin: 1rem 0 0;
`;

const SetupTable: React.FC<{ items: SetupItem[]; columns: string[] }> = ({
  items,
  columns,
}) => (
  <Table>
    <TableHeader columns={columns} />
    <tbody>
      {items.map((item) => (
        <TableRow key={item.name}>
          <TableCell>
            <strong>{item.name}</strong>
          </TableCell>
          <TableCell>{item.detail}</TableCell>
        </TableRow>
      ))}
    </tbody>
    <TableFooter text={`${items.length} items`} colSpan={2} />
  </Table>
);

const SetupPage: React.FC = () => (
  <>
    <PixelPanel title="VS Code setup">
      <SetupTable
        items={developerSetup.vscode}
        columns={['Extension / setting', 'What I use it for']}
      />
    </PixelPanel>

    <PixelPanel title="Terminal setup">
      <SetupTable
        items={developerSetup.terminal}
        columns={['Tool', 'What I use it for']}
      />
    </PixelPanel>

    <PixelPanel title="Preferred editor font">
      <p>
        <strong>
          {developerSetup.font.name}, {developerSetup.font.size}
        </strong>{' '}
        — {developerSetup.font.reason}
      </p>
      <FontSample>{`const player = 'Mika';
function levelUp(xp: number) {
  return xp + 1; // cozy coding ★
}`}</FontSample>
    </PixelPanel>
  </>
);

export default SetupPage;
