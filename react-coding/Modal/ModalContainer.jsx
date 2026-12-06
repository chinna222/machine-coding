import { createPortal } from "react-dom";
import styles from "./styles.module.css";
import Modal from "./Modal";
function ModalContainer() {
  const showModal = () => {};
  return (
    <div>
      <button onClick={showModal}>Show Modal</button>
      {createPortal(
        <div className={styles.modalContainer}>
          <Modal>
            <div className={styles.headerSection}>
              <h1>Delete Item?</h1>
              <button>X</button>
            </div>
            <p>
              Are you sure you want to delete this item? This action cannot be
              undone
            </p>
            <div className={styles.actions}>
              <button className={styles.cancelButton}>Cancel</button>
              <button className={styles.successButton}>Delete</button>
            </div>
          </Modal>
        </div>,
        document.body,
      )}
    </div>
  );
}

export default ModalContainer;
