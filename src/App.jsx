import { useState } from "react";
import { AppBar, Button, Container, Toolbar, Typography } from "@mui/material";
import "./App.css";
import Dashboard from "./components/Dashboard";

function App() {
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <>
      <Container maxWidth={false} sx={{ width: "100vw", height: "100vh", overflowX: "hidden", overflowY: "auto" }}>
        <AppBar color='inherit'>
          <Toolbar>
            <Typography component='div' sx={{ flexGrow: 1 }}>
              Dashboard Grid
            </Typography>
            <Button variant='contained' color='info' onClick={() => setOpenDialog(true)}>
              Add Tile
            </Button>
          </Toolbar>
        </AppBar>

        <Dashboard open={openDialog} onClose={() => setOpenDialog(false)} />
      </Container>
    </>
  );
}

export default App;
