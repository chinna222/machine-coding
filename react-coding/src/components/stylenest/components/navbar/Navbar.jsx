import Button from "../../assets/Button.svg";
import Logo from "../../assets/Logo.svg";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <a href="/" className={styles.logo}>
          {<img src={Logo} />}
        </a>

        <nav className={styles.navigation} aria-label="Primary navigation">
          <a href="/products">Shop all</a>
          <a href="/latest-arrivals">Latest arrivals</a>
        </nav>

        <button
          type="button"
          className={styles.cartButton}
          aria-label="Open shopping cart"
        >
          <img src={Button} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
