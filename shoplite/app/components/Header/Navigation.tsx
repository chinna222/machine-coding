"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";

function Navigation() {
  const pathname = usePathname();

  return (
    <div className={styles.headerLinks}>
      <Link href="/" className={pathname === "/" ? styles.active : undefined}>
        Home
      </Link>
      <Link
        href="/products"
        className={pathname.startsWith("/products") ? styles.active : undefined}
      >
        Products
      </Link>
    </div>
  );
}

export default Navigation;
