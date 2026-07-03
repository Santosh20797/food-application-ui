import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Tracking({ onReset }) {
  const [deliveryRecords, setDeliveryRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch from your verified port 8085 endpoint
  useEffect(() => {
    // Make sure your DeliveryController has @CrossOrigin(origins = "http://localhost:5173") active!
    axios.get('http://localhost:8085/api/deliveries')
      .then((response) => {
        setDeliveryRecords(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error connecting to Delivery-Service:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div style={{ padding: '40px', textAlign: 'center', fontWeight: '600' }}>Syncing dispatch console coordinates...</div>;
  }

  // Pick the latest delivery log row entries generated at the tail end of your database table array
  const latestDelivery = deliveryRecords[deliveryRecords.length - 1] || {
    orderId: "Fetching...",
    customerAddress: "Not Provided",
    status: "PENDING",
    courierId: null
  };

  return (
    <div className="delivery-view-container">
      <div className="delivery-success-check">🎉</div>
      <h3>Order Successfully Dispatched!</h3>
      <p>Your microservice pipeline coordinates are logged under global parameters.</p>
      
      <div className="delivery-monitor-box">
        <h4 style={{ margin: '0 0 15px 0', borderBottom: '1px solid #f1f2f6', paddingBottom: '10px' }}>
          Real-time Dispatch Console
        </h4>
        
        {/* Render parameters straight from your database row attributes! */}
        <div style={{ fontSize: '13px', color: '#2c3e50', marginBottom: '15px', lineHeight: '1.6' }}>
          <p><strong>Tracking Order Reference ID:</strong> #{latestDelivery.orderId}</p>
          <p><strong>Destination Address Coordinates:</strong> {latestDelivery.customerAddress || "123 Electronic City, Bengaluru"}</p>
          <p><strong>Courier Identity Allocation:</strong> {latestDelivery.courierId ? `Rider #${latestDelivery.courierId}` : "Waiting for partner assignment..."}</p>
        </div>

        <h4 style={{ margin: '20px 0 10px 0', fontSize: '14px' }}>Milestone Progress Indicators</h4>
        <ul className="delivery-milestones-timeline">
          <li className="milestone-completed">Order logged inside Order-Service database row</li>
          <li className="milestone-completed">Payment transaction ledger entry synchronized</li>
          
          {/* Dynamic class conditional matching straight to your backend 'status' property parameter */}
          <li className={latestDelivery.status === 'PENDING' ? 'milestone-active' : 'milestone-completed'}>
            Kitchen processing your menu selections... ({latestDelivery.status})
          </li>
          
          <li className={latestDelivery.status === 'SHIPPED' ? 'milestone-active' : 'milestone-pending'}>
            Rider moving to drop coordinates
          </li>
        </ul>
      </div>
      
      <button className="return-to-menu-btn" onClick={onReset}>Place Another Order</button>
    </div>
  );
}

export default Tracking;
