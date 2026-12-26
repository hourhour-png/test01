
import React from "react";
import { Link, useLocation } from "react-router-dom";
import "./Invoice.css";

function Invoice() {
  const location = useLocation();

  // Get Invoice Data
  const savedInvoice = JSON.parse(
    localStorage.getItem("last_invoice") || "null"
  );

  const invoice =
    location.state?.invoice || savedInvoice;

  // Check Invoice
  if (!invoice || !invoice.items?.length) {
    return (
      <div className="invoice-empty">
        <h2>No Invoice Found!</h2>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  const { invoiceNumber, date, items } = invoice;

  const subtotal = items.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  return (
    <div className="invoice-page">
      <div className="invoice-container">

        {/* Header */}
        <div className="invoice-header">
          <div>
            <h1>
              ELECTRO<span>STORE</span>
            </h1>
            <p>Your Digital World</p>
          </div>

          <div className="invoice-title">
            <h2>INVOICE</h2>
            <p>#{invoiceNumber}</p>
          </div>
        </div>

        <hr />

        {/* Invoice Information */}
        <div className="invoice-details">
          <div>
            <h3>Invoice To</h3>
            <p>Customer</p>
            <p>Electronic Store Customer</p>
          </div>

          <div>
            <h3>Invoice Details</h3>
            <p>Invoice No: {invoiceNumber}</p>
            <p>Date: {date}</p>
            <p>Status: Order Received</p>
          </div>
        </div>

        {/* Product Table */}
        <table className="invoice-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Total</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className="invoice-product">
                  <img
                    src={item.image}
                    alt={item.name}
                  />
                  <span>{item.name}</span>
                </td>

                <td>
                  ${Number(item.price).toFixed(2)}
                </td>

                <td>{item.quantity}</td>

                <td>
                  $
                  {(
                    Number(item.price) * item.quantity
                  ).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Total */}
        <div className="invoice-total">
          <div>
            <span>Subtotal</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>

          <div>
            <span>Delivery Fee</span>
            <strong>FREE</strong>
          </div>

          <div>
            <span>Tax</span>
            <strong>Included</strong>
          </div>

          <div className="grand-total">
            <span>Grand Total</span>
            <strong>${subtotal.toFixed(2)}</strong>
          </div>
        </div>

        {/* Footer */}
        <div className="invoice-footer">
          <h3>Thank You For Your Purchase!</h3>
          <p>
            We appreciate your shopping with ElectroStore.
          </p>
          <p>Have a great day!</p>
        </div>

        {/* Buttons */}
        <div className="invoice-actions">
          <button onClick={() => window.print()}>
            <i className="fa-solid fa-print"></i>
            Print Invoice
          </button>

          <Link to="/products">
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Invoice;
