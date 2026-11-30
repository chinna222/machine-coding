import { useContext, useState } from "react";
import { ChevronRight } from "lucide-react";
import { FileExplorerContext } from "../FileExplorerContext.js";
import styles from "./TreeNode.module.css";

function TreeNode({ nodeId, depth }) {
  const { nodes, selectedId, setSelectedId } = useContext(FileExplorerContext);
  const node = nodes[nodeId];
  const [isCollapsed, setIsCollapsed] = useState(false);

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
        {node.type === "folder" &&
          node.childIds.map((id) => (
            <TreeNode key={id} nodeId={id} depth={depth + 1} />
          ))}
      </div>
    </>
  );
}

export default TreeNode;
