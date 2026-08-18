import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';

function createData(
  command: string,
  new_files: string,
  modified_files: string,
  deleted_files: string,
  scope: string,
) {
  return { command, new_files, modified_files, deleted_files, scope };
}

const rows = [
  createData('git add .', "✅", "✅", "✅", "Current directory and its subdirectories"),
  createData('git add -A', "✅", "✅", "✅", "Entire repository"),
  createData('git add --all', "✅", "✅", "✅", "Entire repository"),
];

export default function StagingTable() {
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Command</TableCell>
            <TableCell align="right">Adds new files</TableCell>
            <TableCell align="right">Adds modified files</TableCell>
            <TableCell align="right">Stages deleted files</TableCell>
            <TableCell align="center">Scope</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow
              key={row.command}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                <code>
                  {row.command}
                </code>
              </TableCell>
              <TableCell align="center">{row.new_files}</TableCell>
              <TableCell align="center">{row.modified_files}</TableCell>
              <TableCell align="center">{row.deleted_files}</TableCell>
              <TableCell align="center">{row.scope}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
