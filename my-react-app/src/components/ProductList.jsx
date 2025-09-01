import ProductItem from "./ProductItem";

const ProductList = ({ products, onAddToCart }) => {
  return (
    <section>
      <h2>Productos</h2>
      {products.length === 0 ? (
        <p>Cargando productos...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {products.map((singleProduct) => (
            <ProductItem
              key={singleProduct.id}
              product={singleProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

export default ProductList;
