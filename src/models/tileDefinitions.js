import { mdiServer, mdiNetwork, mdiRouterNetwork } from "@mdi/js";

export const TILE_DEFINITIONS = [
  {
    id: "servers",
    title: "Servers",
    iconProps: { path: mdiServer, size: 1 },
    span: { cols: 6, rows: 1 },
    position: { x: 0, y: 0 },
    component: "Servers",
  },
  {
    id: "networks",
    title: "Networks",
    iconProps: { path: mdiNetwork, size: 1 },
    span: { cols: 2, rows: 1 },
    position: { x: 4, y: 0 },
    component: "Networks",
  },
  {
    id: "routers",
    title: "Routers",
    iconProps: { path: mdiRouterNetwork, size: 1 },
    span: { cols: 3, rows: 1 },
    position: { x: 4, y: 0 },
    component: "Routers",
  },
  // …add more definitions as needed…
  {
    id: "tile-1",
    title: "tile-1",
    position: { x: 0, y: 0 },
    span: { cols: 2, rows: 1 },
    component: "Servers",
  },
  {
    id: "tile-2",
    title: "tile-2",
    position: { x: 4, y: 0 },
    span: { cols: 2, rows: 1 },
    component: "Servers",
  },
  {
    id: "tile-3",
    title: "tile-3",
    position: { x: 8, y: 0 },
    span: { cols: 2, rows: 1 },
    component: "Servers",
  },
  {
    id: "tile-4",
    title: "tile-4",
    position: { x: 0, y: 2 },
    span: { cols: 2, rows: 1 },
    component: "Servers",
  },
];
