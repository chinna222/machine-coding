import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";
import styles from "./Header.module.css";

function Header() {
  const count = 0;
  return (
    <nav className={styles.navbar}>
      <Link href="/" className={styles.logo}>
        Shop<span className={styles.logoAccent}>lite</span>
      </Link>
      <div className={styles.headerLinks}>
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
      </div>
      <Link href="/cart" aria-label="Cart" className={styles.cartLink}>
        <span className={styles.cartIconWrapper}>
          <FiShoppingCart className={styles.cartIcon} />
          <span className={styles.cartCount}>{count}</span>
        </span>
        <span className={styles.cartText}>Cart</span>
      </Link>
    </nav>
  );
}

export default Header;
