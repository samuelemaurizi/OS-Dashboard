import { lazy, Suspense, useRef } from "react";
import { IconButton, Paper, Stack, Typography } from "@mui/material";
import Icon from "@mdi/react";
import { mdiClose, mdiResize } from "@mdi/js";
import { useDashboard } from "../hooks/useDashboard";
import { REMOVE_TILE } from "../context/types";
import { startResizing } from "../utils/startResizing";

const TileWrapper = ({ tile, ...props }) => {
  const { dispatch } = useDashboard();
  const TileComponent = lazy(() => import(`./${tile.component}`));
  const tileRef = useRef(null);

  const style = {
    p: 2,
    gridColumn: `span ${tile.span.cols}`,
    gridRow: `span ${tile.span.rows}`,
    position: "relative",
  };

  return (
    <Paper sx={style} {...props} ref={tileRef}>
      <Stack flex={1} direction='row' justifyContent='space-between' alignItems='center' bgcolor='#cfe8fc'>
        <Typography pl={1}>{tile.title}</Typography>
        <IconButton onClick={() => dispatch({ type: REMOVE_TILE, payload: { tileId: tile.id } })}>
          <Icon path={mdiClose} size={1} />
        </IconButton>
      </Stack>

      <Suspense>
        <TileComponent tile={tile} />
      </Suspense>

      <IconButton
        onMouseDown={(e) => startResizing(e, tile, tileRef, dispatch)}
        sx={{
          position: "absolute",
          bottom: 8,
          right: 8,
          bgcolor: "#cfe8fc",
        }}
        color='info'
      >
        <Icon path={mdiResize} size={1} />
      </IconButton>
    </Paper>
  );
};

export default TileWrapper;
