
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState(() => {
    return JSON.parse(localStorage.getItem("electronic_cart")) || [];
  });

  // Save Cart
  useEffect(() => {
    localStorage.setItem("electronic_cart", JSON.stringify(cartItems));
    window.dispatchEvent(new Event("cartUpdated"));
  }, [cartItems]);

  // Increase Quantity
  const increaseQty = (id) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQty = (id) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  // Remove Product
  const removeItem = (id) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  // Clear Cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate Total
  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="cart-page">

      <div className="cart-container">

        {/* Header */}
        <div className="cart-header">
          <div>
            <h1>Shopping Cart ({totalItems} items)</h1>
            <p>Review your selected products before checkout</p>
          </div>

          {cartItems.length > 0 && (
            <button className="clear-btn" onClick={clearCart}>
              <i className="fa-solid fa-trash"></i>
              Clear Cart<span class="material-symbols-outlined">delete</span>
            </button>
          )}
        </div>

        <div className="cart-content">

          {/* Cart Products */}
          <div className="cart-products">

            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <i className="fa-solid fa-cart-shopping"></i>
                <h2>Your Cart is Empty</h2>
                <p>You haven't added any products yet.</p>

                <Link to="/products" className="shop-btn">
                  Continue Shopping
                </Link>
              </div>
            ) : (

              cartItems.map(item => (
                <div className="cart-item" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-product-img"
                  />

                  <div className="cart-product-info">
                    <h3>{item.name}</h3>
                    <p>${Number(item.price).toFixed(2)} each</p>
                    <small>Available Product</small>
                  </div>

                  <div className="quantity-control">
                    <button onClick={() => decreaseQty(item.id)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQty(item.id)}>
                      +
                    </button>
                  </div>

                  <h3 className="item-price">
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </h3>

                  <button
                    className="delete-btn"
                    onClick={() => removeItem(item.id)}
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>

                </div>
              ))

            )}

            {cartItems.length > 0 && (
              <Link to="/products" className="back-shopping">
                ← Add More Items from Shop
              </Link>
            )}

          </div>

          {/* Order Summary */}
          {cartItems.length > 0 && (
            <div className="order-summary">

              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Items Subtotal</span>
                <strong>${subtotal.toFixed(2)}</strong>
              </div>

              <div className="summary-row">
                <span>Delivery Fee</span>
                <strong>Calculated at checkout</strong>
              </div>

              <div className="summary-row">
                <span>Tax & Service</span>
                <strong className="included">Included</strong>
              </div>

              <hr />

              <div className="summary-total">
                <strong>Subtotal</strong>
                <h1>${subtotal.toFixed(2)}</h1>
              </div>

              <button
                className="checkout-btn"
                onClick={() => navigate("/checkout")}
              >
                <i className="fa-solid fa-arrow-right"></i>
                Proceed to Checkout
              </button>

              <p className="checkout-note">
                Delivery details will be selected in the next step.
              </p>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Cart;
