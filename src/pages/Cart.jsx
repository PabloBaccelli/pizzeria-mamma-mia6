import { useContext } from "react";

import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, total, increment, decrement } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Carrito 🛒</h2>

      {cart.length === 0 ? (
        <p>El carrito está vacío.</p>
      ) : (
        <>
          {cart.map((pizza) => (
            <div
              key={pizza.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                marginBottom: "20px",
              }}
            >
              <img
                src={pizza.img}
                alt={pizza.name}
                width="100"
              />

              <div>
                <p>{pizza.name}</p>

                <p>
                  ${pizza.price.toLocaleString()}
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <button onClick={() => decrement(pizza.id)}>
                    -
                  </button>

                  <span>{pizza.quantity}</span>

                  <button onClick={() => increment(pizza.id)}>
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}

          <h3>
            Total: ${total.toLocaleString()}
          </h3>

          <button>Pagar 💳</button>
        </>
      )}
    </div>
  );
};

export default Cart;