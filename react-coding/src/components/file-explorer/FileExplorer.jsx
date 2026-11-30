import { useEffect, useState } from "react";
import ContextMenu from "./ContextMenu/ContextMenu";
import TreeNode from "./TreeNode/TreeNode";
import { FileExplorerContext } from "./FileExplorerContext.js";
import { INITIAL_NODES, ROOT_ID } from "./data.js";
import styles from "./fileExplorer.module.css";

export default function FileExplorer() {
  const [nodes, setNodes] = useState(INITIAL_NODES);
  const [selectedId, setSelectedId] = useState(null);
  const [menu, setMenu] = useState(null);

  const createNewFile = (name) => {};
  const createNewFolder = (name) => {};
  const renameNode = () => {};
  const deleteNode = () => {};

  const openMenu = (event) => {
    const row = event.target.closest("[data-node-id]");
    if (!row) return;

    event.preventDefault();
    setMenu({
      x: event.clientX,
      y: event.clientY,
      nodeId: row.dataset.nodeId,
    });
  };

  useEffect(() => {
    if (!menu) return;

    const closeOnClick = (event) => {
      if (event.target.closest("[data-context-menu]")) return;
      setMenu(null);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenu(null);
    };

    window.addEventListener("click", closeOnClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("click", closeOnClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menu]);

  return (
    <FileExplorerContext.Provider
      value={{ nodes, setNodes, selectedId, setSelectedId }}
    >
      <div className={styles.fileExplorer} onContextMenu={openMenu}>
        <TreeNode nodeId={ROOT_ID} depth={0} />
        {menu && (
          <ContextMenu
            x={menu.x}
            y={menu.y}
            createNewFile={createNewFile}
            createNewFolder={createNewFolder}
            renameNode={renameNode}
            deleteNode={deleteNode}
          />
        )}
      </div>
    </FileExplorerContext.Provider>
  );
}
