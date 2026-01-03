import React, { useEffect, useContext } from 'react';
import './Verify.css';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { StoreContext } from '../../context/Storecontext';

const Verify = () => {
  const [searchParams] = useSearchParams(); // ✅ fixed typo
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");

  const { url } = useContext(StoreContext);
  const navigate = useNavigate();

  const verifyPayment = async () => {
    try {
      const response = await axios.post(`${url}/api/order/verify`, { success, orderId });

      if (response.data.success) {
        navigate('/myorders');
      } else {
        navigate('/');
      }
    } catch (error) {
      console.error("Verification error:", error.message);
      navigate('/');
    }
  };

  useEffect(() => {
    if (orderId) {
      verifyPayment();
    } else {
      navigate('/');
    }
  }, []);

  return (
    <div className='verify'>
      <div className="spinner">
        {/* Optional: Add loading animation here */}
        <p>Verifying payment, please wait...</p>
      </div>
    </div>
  );
};

export default Verify;
