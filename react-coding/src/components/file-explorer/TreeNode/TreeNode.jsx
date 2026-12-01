import { useContext, useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { FileExplorerContext } from "../FileExplorerContext.js";
import styles from "./TreeNode.module.css";

function TreeNode({ nodeId, depth }) {
  const {
    nodes,
    selectedId,
    setSelectedId,
    creating,
    finishCreating,
    cancelCreating,
  } = useContext(FileExplorerContext);
  const node = nodes[nodeId];
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [draftName, setDraftName] = useState("");
  const isCreatingHere = creating?.parentId === nodeId;

  useEffect(() => {
    if (isCreatingHere) setIsCollapsed(false);
  }, [isCreatingHere]);

  const submitName = (event) => {
    event.preventDefault();
    const trimmed = draftName.trim();
    if (!trimmed) return;
    finishCreating(trimmed);
    setDraftName("");
  };

  const cancelName = () => {
    setDraftName("");
    cancelCreating();
  };

  const clickHandler = () => {
    setSelectedId(nodeId);
    if (node.type === "folder") {
      setIsCollapsed(!isCollapsed);
    }
  };

  return (
    <>
      <div
        onClick={clickHandler}
        className={`${selectedId === nodeId ? styles.selectedNode : ""} ${styles.treeNode}`}
        data-node-id={nodeId}
        style={{ paddingLeft: (depth + 1) * 16 }}
      >
        {node.type === "folder" && (
          <ChevronRight
            className={`${styles.chevron} ${isCollapsed ? "" : styles.chevronOpen}`}
            size={16}
          />
        )}
        <span className={styles.nodeName}>{node.name}</span>
      </div>
      <div
        className={`${styles.children} ${isCollapsed ? styles.collapsed : ""}`}
      >
        {isCreatingHere && (
          <form
            onSubmit={submitName}
            className={styles.treeNode}
            style={{ paddingLeft: (depth + 2) * 16 }}
          >
            <input
              value={draftName}
              autoFocus
              onChange={(event) => setDraftName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Escape") cancelName();
              }}
              placeholder={
                creating.type === "file" ? "File name" : "Folder name"
              }
            />
          </form>
        )}
        {node.type === "folder" &&
          node.childIds.map((id) => (
            <TreeNode key={id} nodeId={id} depth={depth + 1} />
          ))}
      </div>
    </>
  );
}

export default TreeNode;
