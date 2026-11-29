import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { INITIAL_NODES } from "../data.js";
import styles from "./TreeNode.module.css";

function TreeNode({ nodeId, depth, selectedId, setSelectedId }) {
  const node = INITIAL_NODES[nodeId];
  const [isCollapsed, setIsCollapsed] = useState(false);

  const clickHandler = (e) => {
    setSelectedId(e.target.dataset.nodeId);
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      <div
        onClick={clickHandler}
        className={`${selectedId === nodeId ? styles.selectedNode : ""} ${styles.treeNode}`}
        data-node-id={nodeId}
        style={{ paddingLeft: (depth + 1) * 16 }}
      >
        {node.type === "folder" && <ChevronRight size={16} />}
        {node.name}
      </div>
      <div className={`${styles.children} ${isCollapsed && styles.collapsed}`}>
        {node.type === "folder" &&
          node.childIds.map((id) => (
            <TreeNode
              key={id}
              nodeId={id}
              depth={depth + 1}
              selectedId={selectedId}
              setSelectedId={setSelectedId}
            />
          ))}
      </div>
    </>
  );
}

export default TreeNode;
