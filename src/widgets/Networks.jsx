import { Box, Stack, Typography } from "@mui/material";

const Networks = ({ tile }) => {
  return (
    <Box className='tile'>
      <Typography>{tile.title}</Typography>
      <Stack direction='row' spacing={2}>
        <Typography variant='caption'>Cols: {tile.span.cols}</Typography>
        <Typography variant='caption'>Rows: {tile.span.rows}</Typography>
      </Stack>
    </Box>
  );
};

export default Networks;
