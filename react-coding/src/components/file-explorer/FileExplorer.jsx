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
  const [creating, setCreating] = useState(null);

  const createNewFile = (name, parentId) => {
    if (!name || !parentId) return;
    const id = name.split(".")[0];
    const newFile = {
      id: id,
      name,
      type: "file",
      parentId,
    };
    setNodes((prev) => ({
      ...prev,
      [parentId]: {
        ...prev[parentId],
        childIds: [id, ...prev[parentId].childIds],
      },
      [id]: newFile,
    }));
  };
  const createNewFolder = (name) => {};
  const renameNode = () => {};
  const deleteNode = () => {};

  const startCreating = (type) => {
    const target = nodes[menu.nodeId];
    const parentId = target.type === "folder" ? target.id : target.parentId;
    setCreating({ parentId, type });
    setMenu(null);
  };

  const finishCreating = (name) => {
    if (creating.type === "file") createNewFile(name, creating.parentId);
    else createNewFolder(name);
    setCreating(null);
  };

  const cancelCreating = () => setCreating(null);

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
      value={{
        nodes,
        setNodes,
        selectedId,
        setSelectedId,
        creating,
        finishCreating,
        cancelCreating,
      }}
    >
      <div className={styles.fileExplorer} onContextMenu={openMenu}>
        <TreeNode nodeId={ROOT_ID} depth={0} />
        {menu && (
          <ContextMenu
            x={menu.x}
            y={menu.y}
            onNewFile={() => startCreating("file")}
            onNewFolder={() => startCreating("folder")}
            renameNode={renameNode}
            deleteNode={deleteNode}
          />
        )}
      </div>
    </FileExplorerContext.Provider>
  );
}
