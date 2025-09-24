import { createContext, useReducer, useEffect } from "react";
import { ADD_TILE, REMOVE_TILE, MOVE_TILE, RESIZE_TILE, SET_LAYOUT } from "./types";

function reducer(state, action) {
  switch (action.type) {
    case ADD_TILE: {
      const { tileId, definition } = action.payload;

      // Find the first free spot (simple scan left‑to‑right, top‑to‑bottom)
      // const occupied = new Set(state.map((t) => `${t.position.x}-${t.position.y}-${t.span.cols}-${t.span.rows}`));

      // const maxCols = 12; // match the desktop column count of RGL
      // const maxRows = 100; // arbitrary large number – we stop when we find space

      let freePos = null;
      // outer: for (let y = 0; y < maxRows; y++) {
      //   for (let x = 0; x <= maxCols - definition.span.cols; x++) {
      //     // check each cell the new tile would cover
      //     let collides = false;
      //     for (let dx = 0; dx < definition.span.cols; dx++) {
      //       for (let dy = 0; dy < definition.span.rows; dy++) {
      //         const key = `${x + dx}-${y + dy}-${definition.span.cols}-${definition.span.rows}`;
      //         if (occupied.has(key)) {
      //           collides = true;
      //           break;
      //         }
      //       }
      //       if (collides) break;
      //     }
      //     if (!collides) {
      //       freePos = { x, y };
      //       break outer;
      //     }
      //   }
      // }

      // Fallback – put it at (0,0) if we somehow didn't find a spot
      const pos = freePos || { x: 0, y: 0 };

      const newTile = {
        ...definition,
        id: tileId,
        position: pos,
        span: { ...definition.span },
      };
      return [...state, newTile];
    }

    case REMOVE_TILE:
      return state.filter((t) => t.id !== action.payload.tileId);

    case MOVE_TILE: {
      const { tileId, position } = action.payload;
      return state.map((t) => (t.id === tileId ? { ...t, position: { ...position } } : t));
    }

    case RESIZE_TILE: {
      const { tileId, span } = action.payload;
      return state.map((t) => (t.id === tileId ? { ...t, span: { ...span } } : t));
    }

    case SET_LAYOUT:
      // Payload is an array of PlacedTile objects (already in our shape)
      return action.payload;

    default:
      return state;
  }
}

/* --------------------------------------------------------------
   Context creation
   -------------------------------------------------------------- */
const DashboardStateContext = createContext(null);
const DashboardDispatchContext = createContext(null);

/* --------------------------------------------------------------
   Provider component
   -------------------------------------------------------------- */
export function DashboardProvider({ children, initial = [] }) {
  // Load any saved layout from localStorage (fallback to empty array)
  const init = (arg) => {
    try {
      const raw = localStorage.getItem("dashboardLayout");
      return raw ? JSON.parse(raw) : arg;
    } catch (e) {
      console.info("Error in Local Storage", e);
      return arg;
    }
  };

  const [layout, dispatch] = useReducer(reducer, initial, init);

  // Persist layout on every change (debounced a bit to avoid thrashing)
  useEffect(() => {
    const timeout = setTimeout(() => {
      try {
        localStorage.setItem("dashboardLayout", JSON.stringify(layout));
      } catch (e) {
        console.info("Error in Local Storage", e);
      }
    }, 1000);
    return () => clearTimeout(timeout);
  }, [layout]);

  return (
    <DashboardStateContext.Provider value={layout}>
      <DashboardDispatchContext.Provider value={dispatch}>{children}</DashboardDispatchContext.Provider>
    </DashboardStateContext.Provider>
  );
}

export { DashboardStateContext, DashboardDispatchContext };
