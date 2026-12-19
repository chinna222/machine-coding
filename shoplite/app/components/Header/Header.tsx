import Link from "next/link";
import Navigation from "./Navigation";
import CartLink from "./CartLink";
import styles from "./Header.module.css";

function Header() {
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        Shop<span className={styles.logoAccent}>lite</span>
      </Link>
      <Navigation />
      <CartLink />
    </nav>
  );
}

export default Header;
