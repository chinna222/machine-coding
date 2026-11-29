import { INITIAL_NODES } from "../data.js";
import styles from "./TreeNode.module.css";

function TreeNode({ nodeId, depth, selectedId, setSelectedId }) {
  const node = INITIAL_NODES[nodeId];

  const clickHandler = (e) => {
    console.log("check target", e.target.dataset.nodeId);
    setSelectedId(e.target.dataset.nodeId);
  };

  return (
    <>
      <div
        onClick={clickHandler}
        className={`${selectedId === nodeId ? styles.selectedNode : ""} ${styles.treeNode}`}
        data-node-id={nodeId}
        style={{ paddingLeft: (depth + 1) * 16 }}
      >
        {node.name}
      </div>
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
    </>
  );
}

export default TreeNode;
