import { useState } from "react";
import styles from "./ContextMenu.module.css";

function ContextMenu({
  x,
  y,
  createNewFile,
  createNewFolder,
  renameNode,
  deleteNode,
}) {
  const [creating, setCreating] = useState(null);
  const [name, setName] = useState("");

  const submitName = (event) => {
    event.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    if (creating === "file") createNewFile(trimmed);
    if (creating === "folder") createNewFolder(trimmed);
  };

  return (
    <div
      className={styles.contextMenu}
      data-context-menu
      style={{ top: y, left: x }}
      role="menu"
    >
      {creating ? (
        <form onSubmit={submitName}>
          <input
            className={styles.contextMenuInput}
            value={name}
            autoFocus
            onChange={(event) => setName(event.target.value)}
            placeholder={creating === "file" ? "File name" : "Folder name"}
          />
        </form>
      ) : (
        <>
          <button
            onClick={() => setCreating("file")}
            type="button"
            className={styles.contextMenuItem}
            role="menuitem"
          >
            New File
          </button>
          <button
            onClick={() => setCreating("folder")}
            type="button"
            className={styles.contextMenuItem}
            role="menuitem"
          >
            New Folder
          </button>
          <button
            onClick={renameNode}
            type="button"
            className={styles.contextMenuItem}
            role="menuitem"
          >
            Rename
          </button>
          <button
            onClick={deleteNode}
            type="button"
            className={styles.contextMenuItem}
            role="menuitem"
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
}

export default ContextMenu;
