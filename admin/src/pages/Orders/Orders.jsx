import React, { useEffect, useState } from 'react';
import './Orders.css';
import { toast } from 'react-toastify';
import axios from 'axios';
import { assets } from '../../assets/assets';

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAllOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${url}/api/order/list`);
      if (response.data.success) {
        setOrders(response.data.data);
        console.log(response.data.data);
      } else {
        toast.error("Failed to fetch orders.");
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Server error while fetching orders.");
    } finally {
      setLoading(false);
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(`${url}/api/order/status`, {
        orderId,
        status: event.target.value,
      });

      if (response.data.success) {
        await fetchAllOrders(); // Refresh list after update
        toast.success("Order status updated.");
      } else {
        toast.error("Failed to update status.");
      }
    } catch (error) {
      console.error("Status update failed:", error);
      toast.error("Error updating order status.");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const statusOptions = ["Food Processing", "Out for delivery", "Delivered"];

  return (
    <div className="order add">
      <h3>Order Page</h3>

      {loading ? (
        <p>Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <div key={order._id} className="order-item">
              <img src={assets.parcel_icon} alt="parcel" />

              <div className="order-item-details">
                <p className="order-item-food">
                  {order.items?.map((item) => (
                    <span key={item._id || item.name}>
                      {item.name} x{item.quantity}
                      {", "}
                    </span>
                  ))}
                </p>

                <p className="order-item-name">
                  {order.address?.firstName} {order.address?.lastName}
                </p>

                <div className="order-item-address">
                  <p>{order.address?.street},</p>
                  <p>
                    {order.address?.city}, {order.address?.state},{' '}
                    {order.address?.country}, {order.address?.zipcode}
                  </p>
                </div>

                <p className="order-item-phone">{order.address?.phone}</p>
              </div>

              <p>Items: {order.items?.length || 0}</p>
              <p>
                {order.amount?.toLocaleString('en-US', {
                  style: 'currency',
                  currency: 'USD',
                })}
              </p>

              <select
                onChange={(event) => statusHandler(event, order._id)}
                value={order.status}
              >
                {statusOptions.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
