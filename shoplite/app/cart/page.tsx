"use client";

import Image from "next/image";
import Link from "next/link";
import { FiTrash2 } from "react-icons/fi";
import { useCartStore } from "@/store/cartStore";
import styles from "./Cart.module.css";

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const dispatch = useCartStore((state) => state.dispatch);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1 className={styles.heading}>Shopping Cart</h1>
          <span className={styles.itemCount}>
            {totalItems} {totalItems === 1 ? "item" : "items"}
          </span>
        </div>

        {items.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyText}>Your shopping cart is empty.</p>
            <Link href="/products" className={styles.exploreButton}>
              Explore products
            </Link>
          </div>
        ) : (
          <>
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.id} className={styles.item}>
                  <div className={styles.itemLeft}>
                    <div className={styles.imageWrapper}>
                      <Image
                        src={item.thumbnail}
                        alt={item.title}
                        fill
                        sizes="72px"
                        className={styles.image}
                      />
                    </div>

                    <div className={styles.itemInfo}>
                      <Link
                        href={`/products/${item.id}`}
                        className={styles.title}
                      >
                        {item.title}
                      </Link>
                      <span className={styles.unitPrice}>
                        ${item.price.toFixed(2)} each
                      </span>

                      <div className={styles.controls}>
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.title}`}
                          className={styles.qtyButton}
                          onClick={() =>
                            dispatch({ type: "decrement", id: item.id })
                          }
                        >
                          −
                        </button>
                        <span className={styles.quantity}>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.title}`}
                          className={styles.qtyButton}
                          disabled={item.quantity >= item.stock}
                          onClick={() =>
                            dispatch({ type: "increment", id: item.id })
                          }
                        >
                          +
                        </button>
                        <button
                          type="button"
                          aria-label={`Remove ${item.title}`}
                          className={styles.removeButton}
                          onClick={() =>
                            dispatch({ type: "removeFromCart", id: item.id })
                          }
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                  </div>

                  <span className={styles.lineTotal}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>

            <div className={styles.footer}>
              <div className={styles.subtotalRow}>
                <span className={styles.subtotalLabel}>Subtotal</span>
                <span className={styles.subtotalValue}>
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <Link href="/checkout" className={styles.checkoutButton}>
                Proceed to Checkout
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
