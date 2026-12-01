import styles from "./ContextMenu.module.css";

function ContextMenu({
  x,
  y,
  onNewFile,
  onNewFolder,
  renameNode,
  deleteNode,
}) {
  return (
    <div
      className={styles.contextMenu}
      data-context-menu
      style={{ top: y, left: x }}
      role="menu"
    >
      <button
        onClick={onNewFile}
        type="button"
        className={styles.contextMenuItem}
        role="menuitem"
      >
        New File
      </button>
      <button
        onClick={onNewFolder}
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
    </div>
  );
}

export default ContextMenu;
