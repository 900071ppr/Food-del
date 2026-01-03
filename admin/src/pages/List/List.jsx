import React, { useEffect, useState } from 'react';
import './List.css';
import axios from 'axios';
import { toast } from 'react-toastify';

const List = ({ url }) => {
  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);
      if (response.data.success) {
        setList(response.data.data);
      } else {
        toast.error('Failed to fetch food list.');
      }
    } catch (error) {
      toast.error('Something went wrong while fetching data.');
      console.error('Fetch error:', error);
    }
  };

  const removeFood = async (foodId) => {
    try {
      const response = await axios.post(`${url}/api/food/remove`, { id: foodId });
      if (response.data.success) {
        toast.success(response.data.message); // ✅ Fix: show message not boolean
        fetchList(); // ✅ don't await, just trigger update
      } else {
        toast.error('Failed to remove food item.');
      }
    } catch (error) {
      toast.error('Error removing food item.');
      console.error(error);
    }
  };

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div className="list add flex-col">
      <p>All Foods List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {list.map((item, index) => (
          <div key={index} className="list-table-format">
            <img
              src={`${url}/images/${item.image}`}
              alt={item.name}
              style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "6px" }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "/noimage.png";

              }}
            />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>₹{item.price}</p>
            <p
              className="cursor"
              style={{ color: "red", fontWeight: "bold", cursor: "pointer" }}
              onClick={() => removeFood(item._id)}
            >
              ×
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default List;
