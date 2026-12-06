import Styles from "./styles.module.css";
function Modal({ children }) {
  return <div className={Styles.modalBox}>{children}</div>;
}

export default Modal;
