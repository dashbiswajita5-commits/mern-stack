import React from 'react';

const Shopping = () => {
  const cart = [
    { id: 1, item: 'Shoes', qty: 2, price: 1500 },
    { id: 2, item: 'Bag', qty: 1, price: 1200 },
    { id: 3, item: 'Watch', qty: 3, price: 2500 }
  ];

  const grandTotal = cart.reduce((acc, curr) => acc + curr.qty * curr.price, 0);

  return (
    <div>
      <h2>Shopping</h2>
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {cart.map(item => {
            const total = item.qty * item.price;
            return (
              <tr key={item.id}>
                <td>{item.item}</td>
                <td>{item.qty}</td>
                <td>₹{item.price}</td>
                <td>₹{total}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h3>Grand Total: ₹{grandTotal}</h3>
    </div>
  );
};

export default Shopping;