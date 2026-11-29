import { useState } from "react";
import TreeNode from "./TreeNode/TreeNode";
import { ROOT_ID } from "./data.js";
import styles from "./fileExplorer.module.css";

export default function FileExplorer() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <div className={styles.fileExplorer}>
      <TreeNode
        nodeId={ROOT_ID}
        depth={0}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
      />
    </div>
  );
}
