import "./NetEarnings.css";

const NetEarnings = () => {

  const data = new Array(12).fill({});

  return (
    <div className="netearnings-page">
      <div className="earnings-card">
        <div className="earnings-table">
          <div className="earnings-header">
            <div>Sr no.</div>
            <div>Date</div>
            <div>Beneficiary Name</div>
            <div>Type Of Beneficiary</div>
            <div>Number Of Deals</div>
            <div>Invested Amount</div>
            <div>Earnings</div>
          </div>

          {data.map((_, index) => (
            <div className="earnings-row" key={index}>
              <div>01</div>
              <div>03/11/2025</div>
              <div>Solanki Nimesh Rajendrabhai</div>
              <div>Individual</div>
              <div>10</div>
              <div>₹12,20,000.00</div>
              <div>₹12,20,000.00</div>
            </div>
          ))}

        </div>

<div className="earnings-footer">

  {/* LEFT SIDE */}
  <div className="footer-left">

    <div className="pagination-left">
      <button>{"<<"}</button>
      <button>{"<"}</button>

      <span className="active-page">1</span>
      <span>2</span>
      <span>3</span>
      <span>...</span>
      <span>5</span>

      <button>{">"}</button>
      <button>{">>"}</button>
    </div>

    <div className="items-per-page">
      <select>
        <option>50</option>
        <option>25</option>
        <option>10</option>
      </select>
      <span>Items Per Page</span>
    </div>

  </div>

  {/* RIGHT SIDE */}
  <div className="pagination-count">
    50/248
  </div>

</div>

      </div>
    </div>
  );
};

export default NetEarnings;