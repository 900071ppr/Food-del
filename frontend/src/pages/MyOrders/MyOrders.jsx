import React, { useContext, useEffect, useState } from 'react';
import './MyOrders.css';
import { StoreContext } from '../../context/Storecontext';
import { assets } from '../../assets/assets';
import axios from 'axios';

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await axios.post(`${url}/api/order/userorders`, {}, {
        headers: { token }
      });
      setOrders(response.data.data);
      console.log(response.data.data);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          orders.map((order) => (
            <div key={order._id || order.id || Math.random()} className='my-orders-order'>
              <img src={assets.parcel_icon} alt="Order Parcel Icon" />
              
              <p className='order-items'>
                {order.items.map((item, idx) => (
                  <span key={idx}>
                    {item.name} x {item.quantity}
                    {idx !== order.items.length - 1 && ', '}
                  </span>
                ))}
              </p>

              <p className='order-amount'>₹{order.amount}.00</p>
              <p>Items: {order.items.length}</p>

              <p className='order-status'>
                <span className={`status-dot ${order.status.toLowerCase().replace(" ", "-")}`}></span>
                <b>{order.status}</b>
              </p>

              {/* Optional tracking logic can go here later */}
              {/* <button onClick={handleTrackOrder(order)}>Track Order</button> */}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyOrders;
