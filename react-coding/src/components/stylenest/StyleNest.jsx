import Navbar from "./components/navbar/Navbar";
import styles from "./StyleNest.module.css";

function StyleNest() {
  return (
    <>
      <Navbar />
      <a href="#main-content" className={styles["skip-link"]}>
        Skip to main content
      </a>
      <main id="main-content">
        <section aria-labelledby="product-title">
          <div>{/* Product image gallery */}</div>

          <div>
            <h1 id="product-title">Voyager Hoodie</h1>
            <p>$72</p>
            <button type="button">Add to cart</button>
          </div>
        </section>

        <section aria-labelledby="specifications-title">
          <h2 id="specifications-title">Product specifications</h2>
        </section>

        <section aria-labelledby="related-products-title">
          <h2 id="related-products-title">Related products</h2>
        </section>
      </main>

      <footer>{/* Footer content */}</footer>
    </>
  );
}

export default StyleNest;
