import { useContext } from "react";
import { DashboardStateContext, DashboardDispatchContext } from "../context/DashboardContext.jsx";

export function useDashboard() {
  const state = useContext(DashboardStateContext);
  const dispatch = useContext(DashboardDispatchContext);

  if (state === null || dispatch === null) {
    throw new Error("useDashboard must be used within a DashboardProvider");
  }

  return { layout: state, dispatch };
}
