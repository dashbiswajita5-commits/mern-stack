import React from 'react';

const Discount = () => {
  const products = [
    { id: 1, name: 'Laptop', price: 60000 },
    { id: 2, name: 'Phone', price: 25000 },
    { id: 3, name: 'Tablet', price: 18000 },
    { id: 4, name: 'TV', price: 55000 }
  ];

  return (
    <div>
      <h2>Product Discount Calculator</h2>
      <table>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Original Price</th>
            <th>Discount Status</th>
            <th>Final Price</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => {
            const hasDiscount = product.price > 30000;
            const discountAmount = hasDiscount ? product.price * 0.1 : 0;
            const finalPrice = product.price - discountAmount;

            return (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>₹{product.price}</td>
                <td>{hasDiscount ? '10% Discount Applied' : 'No Discount'}</td>
                <td>₹{finalPrice}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Discount;