import { Box, Stack } from "@mui/material";
import TileCatalogDialog from "./TileCatalogDialog";
import { useDashboard } from "../hooks/useDashboard";
import TileWrapper from "../widgets/TileWrapper";

const Dashboard = ({ open, onClose }) => {
  const { layout } = useDashboard();
  // console.info("layout", layout);

  return (
    <>
      <Stack flex={1} mt={10} mb={10} sx={{ outline: "1px dashed pink", overflow: "auto" }}>
        <Box
          sx={{
            display: "grid",
            // gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))",
            gridTemplateColumns: "repeat(12, 1fr)",
            gridAutoRows: "450px",
            gap: 2,
            p: 2,
            backgroundImage: `
              linear-gradient(to right, pink 1px, transparent 1px),
              linear-gradient(to bottom, pink 1px, transparent 1px)
            `,
            backgroundSize: `calc((100% - ${16}px) / 12) calc(450px + ${16}px)`,
            backgroundPosition: "0 0",
          }}
        >
          {layout.map((tile, idx) => (
            <TileWrapper tile={tile} idx={idx} key={tile.id} />
          ))}
        </Box>
      </Stack>
      {open && <TileCatalogDialog onClose={onClose} />}
    </>
  );
};

export default Dashboard;
