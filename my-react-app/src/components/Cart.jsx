const Cart = ({
  cartItems,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const totalAmount = cartItems.reduce((sum, currentItem) => {
    return sum + currentItem.product.price * currentItem.quantity;
  }, 0);

  const handleClearClick = () => {
    onClearCart();
  };

  return (
    <section>
      <h2>Carrito</h2>

      {cartItems.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {cartItems.map((cartItem) => {
              const handleIncreaseClick = () => onIncreaseQuantity(cartItem.product.id);
              const handleDecreaseClick = () => onDecreaseQuantity(cartItem.product.id);
              const handleRemoveClick   = () => onRemoveItem(cartItem.product.id);

              return (
                <li
                  key={cartItem.product.id}
                  style={{ display: "flex", alignItems: "center", gap: 8, padding: 6 }}
                >
                  <div style={{ flex: 1 }}>
                    <strong>{cartItem.product.name}</strong> — ${cartItem.product.price} c/u
                  </div>

                  <div>
                    <button onClick={handleDecreaseClick}>−</button>
                    <input
                      aria-label="Cantidad"
                      readOnly
                      value={cartItem.quantity}
                      style={{ width: 40, textAlign: "center", margin: "0 6px" }}
                    />
                    <button onClick={handleIncreaseClick}>+</button>
                  </div>

                  <div style={{ width: 120, textAlign: "right" }}>
                    ${cartItem.product.price * cartItem.quantity}
                  </div>

                  <button onClick={handleRemoveClick}>Eliminar</button>
                </li>
              );
            })}
          </ul>

          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            <button onClick={handleClearClick}>Vaciar carrito</button>
            <div>Total: <strong>${totalAmount}</strong></div>
          </div>
        </>
      )}
    </section>
  );
};

export default Cart;
