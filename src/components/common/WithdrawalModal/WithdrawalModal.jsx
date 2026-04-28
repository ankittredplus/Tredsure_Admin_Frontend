import "./WithdrawalModal.css";
import { useState } from "react";

const WithdrawModal = ({ isOpen, onClose, type = "withdraw" }) => {
  const [amount, setAmount] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState("Bank Of India - 123456789102345");
  const accounts = [
    "Bank Of India - 123456789102345",
    "HDFC Bank - 987654321098765",
    "SBI - 112233445566778",
    "Punjab National Bank - 7894561238789",
    "ICICI - 963258741259"
  ];
  const formatINR = (value) => {
    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 2,
    }).format(value);
  };

  const handleChange = (e) => {
    let val = e.target.value.replace(/[^0-9.]/g, "");

    if (val === "") {
      setAmount(0);
      return;
    }

    setAmount(val);
  };
  const accountLabelMap = {
    withdraw: "Select Admin’s Bank Account",
    deposit: "Vendor’s Escrow Account",
  };

  const accountLabel =
    accountLabelMap[type] || "Select Investor Bank Account";
  if (!isOpen) return null;

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        <div className="header">
          <h2>{type === "deposit" ? "Deposit Funds" : "Withdraw Funds"}</h2>
          <span>Balance: ₹12,20,000</span>
        </div>

        <div className="box">
          <label className="ankit-title">{accountLabel}</label>
          <div style={{ position: "relative" }}>
            <div className="input" onClick={() => setDropdownOpen(!dropdownOpen)} style={{ cursor: "pointer" }}>
              {selectedAccount}
              <span>⌄</span>
            </div>
            {dropdownOpen && (
              <div className="withdraw-dropdown">
                {accounts.map(acc => (
                  <div
                    key={acc}
                    className={`withdraw-dropdown-option ${acc === selectedAccount ? "active" : ""}`}
                    onClick={() => { setSelectedAccount(acc); setDropdownOpen(false); }}
                  >
                    {acc}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="box">
          <label className="ankit-title">Withdrawal Amount</label>
          <input
            className="input"
            value={`₹${formatINR(amount)}`}
            onChange={handleChange}
          />
        </div>

        <div className="actions">
          <button className="primary">
            {type === "deposit" ? "Deposit Now" : "Withdraw Now"}
          </button>
          <button className="secondary" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

export default WithdrawModal;