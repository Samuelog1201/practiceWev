import { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const App = () => {
  const [products, setProducts]   = useState([]);
  const [cartItems, setCartItems] = useState([]); 

  // Cargar productos al montar
  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch("/products.json");
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error("Error cargando productos:", error);
      }
    };
    load();
  }, []);

  // Agregar al carrito (si existe, aumento cantidad)
  const handleAddToCart = (productToAdd) => {
    setCartItems((previousCart) => {
      const existing = previousCart.find((item) => item.product.id === productToAdd.id);
      if (existing) {
        return previousCart.map((item) =>
          item.product.id === productToAdd.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...previousCart, { product: productToAdd, quantity: 1 }];
    });
  };

  const handleIncreaseQuantity = (productId) => {
    setCartItems((previousCart) =>
      previousCart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const handleDecreaseQuantity = (productId) => {
    setCartItems((previousCart) =>
      previousCart
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId) => {
    setCartItems((previousCart) =>
      previousCart.filter((item) => item.product.id !== productId)
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: 12 }}>
      <h1>Carrito (React + Arrow Functions)</h1>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <ProductList products={products} onAddToCart={handleAddToCart} />

        <Cart
          cartItems={cartItems}
          onIncreaseQuantity={handleIncreaseQuantity}
          onDecreaseQuantity={handleDecreaseQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </div>
    </main>
  );
};

export default App;
