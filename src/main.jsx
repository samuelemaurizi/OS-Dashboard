import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.jsx";
import { DashboardProvider } from "./context/DashboardContext.jsx";
import { mockedLayout } from "./mock/mockedLayout.js";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <DashboardProvider initial={mockedLayout}>
        <App />
      </DashboardProvider>
    </BrowserRouter>
  </StrictMode>
);
