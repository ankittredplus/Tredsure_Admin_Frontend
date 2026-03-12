import React from "react";
import "./NotificationPage.css";
const notifications = [
  { type: "Vendor", color: "vendor", action: "View Vendor" },
  { type: "Investor", color: "investor", action: "View Investor" },
  { type: "Deal", color: "deal", action: "View Deal" },
  { type: "Payout", color: "payout", action: "View Payout" },
  { type: "Transaction", color: "transaction", action: "View Transaction" },
  { type: "Admin Wallet", color: "wallet", action: "View Admin Wallet" },
  { type: "Transaction", color: "transaction", action: "View Transaction" },
  { type: "Admin Wallet", color: "wallet", action: "View Admin Wallet" },
  { type: "Subscriptions", color: "subscription", action: "View Subscriptions" },
];

const NotificationPage = () => {
  return (
    <div className="notification-page">
      {/* Notification List */}
      <div className="notification-list">
        {notifications.map((n, i) => (
          <div key={i} className="notification-card">
            
            <div className="notification-left">
              <span className={`tag ${n.color}`}>{n.type}</span>

              <p>
                Dangote Cement Deal has gone LIVE! Review details and invest
                before it closes.
              </p>
            </div>

            <div className="notification-right">
              <span className="time">30/10/2025&nbsp;&nbsp;4:23 pm</span>
              <button className="view-btn">{n.action}</button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default NotificationPage;
