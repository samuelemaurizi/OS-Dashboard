export const startResizing = (e, tile, tileRef, dispatch) => {
  e.preventDefault();

  const startX = e.clientX;
  const startY = e.clientY;

  const parent = tileRef.current;
  if (!parent) return;

  const cellWidth = parent.offsetWidth / tile.span.cols;
  const cellHeight = parent.offsetHeight / tile.span.rows;

  const onMouseMove = (moveEvent) => {
    const dx = moveEvent.clientX - startX;
    const dy = moveEvent.clientY - startY;

    const newCols = Math.max(1, tile.span.cols + Math.round(dx / cellWidth));
    const newRows = Math.max(1, tile.span.rows + Math.round(dy / cellHeight));

    dispatch({
      type: "RESIZE_TILE",
      payload: { tileId: tile.id, span: { cols: newCols, rows: newRows } },
    });
  };

  const onMouseUp = () => {
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
  };

  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
};
