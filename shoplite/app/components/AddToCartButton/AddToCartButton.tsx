"use client";

import { useCartStore, type CartItem } from "@/store/cartStore";
import styles from "./AddToCartButton.module.css";

interface AddToCartButtonProps {
  product: Omit<CartItem, "quantity">;
  className?: string;
}

export default function AddToCartButton({
  product,
  className,
}: AddToCartButtonProps) {
  const isInCart = useCartStore((state) =>
    state.items.some((item) => item.id === product.id)
  );
  const dispatch = useCartStore((state) => state.dispatch);

  const isOutOfStock = product.stock <= 0;

  const handleAddToCart = () => {
    if (isInCart || isOutOfStock) return;
    dispatch({ type: "addToCart", product });
  };

  return (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={isInCart || isOutOfStock}
      className={`${styles.button} ${isInCart ? styles.added : ""} ${
        className ?? ""
      }`}
    >
      {isOutOfStock ? "Out of stock" : isInCart ? "Added to cart" : "Add to cart"}
    </button>
  );
}
