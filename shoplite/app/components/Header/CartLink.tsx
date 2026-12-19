"use client";

import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";
import styles from "./Header.module.css";

export default function CartLink() {
  const count = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <Link href="/cart" aria-label="Cart" className={styles.cartLink}>
      <span className={styles.cartIconWrapper}>
        <FiShoppingCart className={styles.cartIcon} />
        <span className={styles.cartCount}>{count}</span>
      </span>
      <span className={styles.cartText}>Cart</span>
    </Link>
  );
}
