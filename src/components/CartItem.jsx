import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from '../features/CartSlice.jsx';

function CartItem({ setPage }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const increaseQuantity = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const decreaseQuantity = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  if (cartItems.length === 0) {
    return (
      <section className="cart-page">
        <h1>Shopping Cart</h1>
        <p>Your cart is currently empty.</p>
        <button className="cart-button" onClick={() => setPage('products')}>
          Continue Shopping
        </button>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <h1>Shopping Cart</h1>
      <h2>Total Items: {totalItems}</h2>
      <h2>Total Cost: ${totalAmount}</h2>

      {cartItems.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.image} alt={item.name} />
          <div>
            <h3>{item.name}</h3>
            <p>Unit Price: ${item.price}</p>
            <p>Subtotal: ${item.price * item.quantity}</p>

            <div className="quantity-controls">
              <button onClick={() => decreaseQuantity(item)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQuantity(item)}>+</button>
            </div>

            <button
              className="remove-btn"
              onClick={() => dispatch(removeItem(item.id))}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      <div className="cart-actions">
        <button className="cart-button" onClick={() => setPage('products')}>
          Continue Shopping
        </button>
        <button className="checkout-button" onClick={() => alert('Checkout coming soon!')}>
          Checkout
        </button>
      </div>
    </section>
  );
}

export default CartItem;
