const ProductItem = ({ product, onAddToCart }) => {
  const handleAddClick = () => {
    onAddToCart(product);
  };

  return (
    <li style={{ display: "flex", justifyContent: "space-between", padding: 6 }}>
      <div>
        <strong>{product.name}</strong> — ${product.price}
      </div>
      <button onClick={handleAddClick}>Agregar al carrito</button>
    </li>
  );
};

export default ProductItem;
