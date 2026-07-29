import React from 'react';

const OnlineOrder = () => {
  const orders = [
    { id: 101, customer: 'Rahul', amount: 2500 },
    { id: 102, customer: 'Priya', amount: 700 },
    { id: 103, customer: 'Rohan', amount: 3500 },
    { id: 104, customer: 'Neha', amount: 1200 }
  ];

  let totalRevenue = 0;

  return (
    <div>
      <h2>Online Order</h2>
      <table>
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Amount</th>
            <th>Shipping</th>
            <th>Final Amount</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => {
            const shipping = order.amount > 2000 ? 0 : 100;
            const finalAmount = order.amount + shipping;
            totalRevenue += finalAmount;

            return (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>₹{order.amount}</td>
                <td>{shipping === 0 ? 'Free' : `₹${shipping}`}</td>
                <td>₹{finalAmount}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <h3>Total Revenue: ₹{totalRevenue}</h3>
    </div>
  );
};

export default OnlineOrder;