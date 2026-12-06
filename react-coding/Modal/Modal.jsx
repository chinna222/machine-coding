import { createPortal } from "react-dom";
import Styles from "./styles.module.css";
function Modal({ children }) {
  return createPortal(
    <div className={Styles.modalContainer}>
      <div className={Styles.modalBox}>{children}</div>
    </div>,
    document.body
  );
}

export default Modal;
