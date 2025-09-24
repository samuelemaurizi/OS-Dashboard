import { Dialog, DialogTitle, DialogContent, List, ListItem, ListItemAvatar, Avatar, ListItemText, IconButton } from "@mui/material";
import Icon from "@mdi/react";
import { mdiClose, mdiMinus, mdiPlus } from "@mdi/js";
import { useDashboard } from "../hooks/useDashboard";
import { TILE_DEFINITIONS } from "../models/tileDefinitions";
import { ADD_TILE, REMOVE_TILE } from "../context/types";

const TileCatalogDialog = ({ onClose }) => {
  const { layout, dispatch } = useDashboard();

  const onAdd = (tileId) => {
    const def = TILE_DEFINITIONS.find((d) => d.id === tileId);
    if (!def) return;
    dispatch({ type: ADD_TILE, payload: { tileId, definition: def } });
  };

  const onRemove = (tileId) => {
    dispatch({ type: REMOVE_TILE, payload: { tileId } });
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth='sm'>
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        Choose a Tile
        <IconButton onClick={onClose} sx={{ marginLeft: "auto" }}>
          <Icon path={mdiClose} size={1} />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <List dense>
          {TILE_DEFINITIONS.map((def) => (
            <ListItem
              key={def.id}
              secondaryAction={
                <>
                  {layout?.some((t) => t.id === def.id) && (
                    <IconButton onClick={() => onRemove(def.id)}>
                      <Icon path={mdiMinus} size={1} />
                    </IconButton>
                  )}
                  <IconButton onClick={() => onAdd(def.id)} disabled={layout?.some((t) => t.id === def.id)}>
                    <Icon path={mdiPlus} size={1} />
                  </IconButton>
                </>
              }
            >
              <ListItemAvatar>
                <Avatar>
                  <Icon {...def.iconProps} />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={def.title} />
            </ListItem>
          ))}
        </List>
      </DialogContent>
    </Dialog>
  );
};

export default TileCatalogDialog;
