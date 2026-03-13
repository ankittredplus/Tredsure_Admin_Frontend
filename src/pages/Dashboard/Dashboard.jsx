import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import Vandor from "../../assets/images/dash_van.png";
import Deal from "../../assets/images/dash_deal.png";
import Finacial from "../../assets/images/dash_finacial.png";
import Invester from "../../assets/images/dash_invest.png";
import Calender from "../../assets/images/dash_calander.png";
import Ankit from "../../assets/images/ankit.png";
import FilterDropdown from "../../components/FilterDropdown";
import AverageDealRatio from "../../components/Charts/AverageDealRatio";
import BusinessGrowthChart from "../../components/Charts/BusinessGrowthChart";
import InvestorAcquisition from "../../components/Charts/InvestorAcquisition";
import BusinessIcon from "../../assets/images/business.png";

const dashboardData = {
  financialSnapshot: {
  title: "Financial Snapshot",
  data: {
    "2024-2025": [
      { label: "Invoiced Value", value: "₹ 35,00,00,000" },
      { label: "Outstanding Invoices", value: "₹ 7,00,00,000" },
      { label: "Invoice Count", value: "110" },
      { label: "Completed Payouts", value: "₹ 60,00,00,000" },
      { label: "Pending Payouts", value: "₹ 40,00,00,000" },
      { label: "Earned Platform Fees", value: "₹ 9,00,000" },
    ],

    "2025-2026": [
      { label: "Invoiced Value", value: "₹ 50,00,00,000" },
      { label: "Outstanding Invoices", value: "₹ 10,00,00,000" },
      { label: "Invoice Count", value: "145" },
      { label: "Completed Payouts", value: "₹ 90,00,00,000" },
      { label: "Pending Payouts", value: "₹ 80,00,00,000" },
      { label: "Earned Platform Fees", value: "₹ 15,00,000" },
    ]
  }
},
  vendorOverview: {
    title: "Vendor Overview",
    items: [
      { label: "Assured Vendors", value: "616" },
      { label: "Unassured Vendors", value: "616" },
      { label: "Black Listed Vendors", value: "20" },
    ],
  },
  investorFunds: {
    title: "Investor Funds",
    items: [
      { label: "Invested Amt.", value: "616" },
      { label: "Investors Wallet Amt.", value: "616" },
      { label: "Referral Investor Amt.", value: "20" },
    ],
  },
  typesOfDeals: {
    title: "Types of Deals",
    items: [
      { label: "Past Deals", value: "616" },
      { label: "Present Deals", value: "616" },
      { label: "Future Deals", value: "20" },
    ],
  },
};

const monthList = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const allGrowthData = [
  { month: "January", investor: 40, investment: 6, revenue: 6 },
  { month: "February", investor: 55, investment: 90, revenue: 25 },
  { month: "March", investor: 70, investment: 50, revenue: 5 },
  { month: "April", investor: 75, investment: 5, revenue: 50},
  { month: "May", investor: 85, investment: 100, revenue: 10},
  { month: "June", investor: 90, investment: 28, revenue: 35 },
  { month: "July", investor: 120, investment: 40, revenue: 36},
  { month: "August", investor: 140, investment: 55, revenue: 2 },
  { month: "September", investor: 110, investment: 20, revenue: 24 },
  { month: "October", investor: 100, investment: 3, revenue: 30 },
  { month: "November", investor: 130, investment: 96, revenue: 38 },
  { month: "December", investor: 150, investment: 2, revenue: 45 },
];

const Dashboard = () => {
  const [startMonth, setStartMonth] = useState(new Date("2025-04-01"));
  const [endMonth, setEndMonth] = useState(new Date("2025-07-01"));

  const [startSingleMonth, setStartSingleMonth] = useState(new Date("2025-04-01"));

  const [startYear, setStartYear] = useState(new Date("2024-01-01"));
  const [endYear, setEndYear] = useState(new Date("2025-01-01"));

  const [investorType, setInvestorType] = useState("Individual Investor");
  const [vendorType, setVendorType] = useState("Assured Vendor");
  const [dealType, setDealType] = useState("Assured Deal");


const growthData = allGrowthData
  .filter((item) => {
    const monthIndex = monthList.indexOf(item.month);
    const startIndex = startMonth.getMonth();
    const endIndex = endMonth.getMonth();

    if (startIndex <= endIndex) {
      return monthIndex >= startIndex && monthIndex <= endIndex;
    } else {
      return monthIndex >= startIndex || monthIndex <= endIndex;
    }
  })
  .sort((a, b) => {
    const startIndex = startMonth.getMonth();
    const indexA = (monthList.indexOf(a.month) - startIndex + 12) % 12;
    const indexB = (monthList.indexOf(b.month) - startIndex + 12) % 12;
    return indexA - indexB;
  });

  const investors = [
    { img: Ankit, name: "Solanki Nimesh Rajndrabhai", amount: "₹ 68,06,703" },
    { img: Ankit, name: "Himalay Bhanderi", amount: "₹ 21,41,136" },
    { img: Ankit, name: "Jeet Shah", amount: "₹ 14,54,136" },
    { img: Ankit, name: "Dubey Aman Sanjivkumar", amount: "₹ 11,21,458" },
  ];

  const vendors = [
    { img: Ankit, name: "Solanki Nimesh Rajndrabhai", amount: "₹ 68,06,703" },
    { img: Ankit, name: "Himalay Bhanderi", amount: "₹ 21,41,136" },
    { img: Ankit, name: "Maniratnam creations", amount: "₹ 14,54,136" },
    { img: Ankit, name: "Dubey Aman Sanjivkumar", amount: "₹ 11,21,458" },
  ];

  const deals = [
    { img: Ankit, name: "Dangote Cement", date: "22 Oct 2025", amount: "₹ 80,00,000.00" },
    { img: Ankit, name: "Dangote Cement", date: "22 Oct 2025", amount: "₹ 80,00,000.00" },
    { img: Ankit, name: "Dangote Cement", date: "22 Oct 2025", amount: "₹ 80,00,000.00" },
    { img: Ankit, name: "Dangote Cement", date: "22 Oct 2025", amount: "₹ 80,00,000.00" },
  ];

  const [growthRange, setGrowthRange] = useState("April-July");
  const growthOptions = [
    "April-July",
    "Aug-Nov",
    "Dec-March"
  ];
  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];
  const [selectedMonth, setSelectedMonth] = useState("April");
const [financialYear, setFinancialYear] = useState("2025-2026");
const financialYearOptions = [
  "2024-2025",
  "2025-2026"
];  useEffect(() => {
  if (growthRange === "April-July") {
    setStartMonth(new Date("2025-04-01"));
    setEndMonth(new Date("2025-07-01"));
  }

  if (growthRange === "Aug-Nov") {
    setStartMonth(new Date("2025-08-01"));
    setEndMonth(new Date("2025-11-01"));
  }

  if (growthRange === "Dec-March") {
    setStartMonth(new Date("2025-12-01"));
    setEndMonth(new Date("2026-03-01"));
  }
}, [growthRange]);

 return (
    <div className="dashboard-grid">
  <div className="dashboard-top-row">

      {/* Financial Snapshot */}
        <div className="card financial-card">
<div className="card-title flex items-center justify-between">

  {/* Left side */}
  <div className="flex items-center gap-2">
    <div className="dash-nav-img">
      <img src={Finacial} alt="icon" className="dash-nav-icon" />
    </div>
    <span>{dashboardData.financialSnapshot.title}</span>
  </div>

  {/* Right side */}
  <FilterDropdown
    icon={Calender}
    options={financialYearOptions}
    value={financialYear}
    onChange={setFinancialYear}
  />

</div>

          <div className="card-content">
  {dashboardData.financialSnapshot.data[financialYear].map((item, idx) => (
    <div key={idx} className="value-box">
      <span>{item.label}</span>
      <strong>{item.value}</strong>
    </div>
  ))}
</div>
        </div>

      {/* Vendor Overview */}
      <div className="card">
        <div className="card-title">
          <div className="dash-nav-img">
            <img src={Vandor} alt="icon" className="dash-nav-icon" />
          </div>
          <span>{dashboardData.vendorOverview.title}</span>
        </div>
        <div className="card-content-block">
          {dashboardData.vendorOverview.items.map((item, idx) => (
            <div key={idx} className="value-box">
              <span>{item.label}</span> <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* Investor Funds */}
      <div className="card">
        <div className="card-title">
          <div className="dash-nav-img">
            <img src={Invester} alt="icon" className="dash-nav-icon" />
          </div>
          <span>{dashboardData.investorFunds.title}</span>
        </div>
        <div className="card-content-block">
          {dashboardData.investorFunds.items.map((item, idx) => (
            <div key={idx} className="value-box">
              <span>{item.label}</span> <strong>₹ {item.value}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* Deals */}
      <div className="card">
        <div className="card-title">
          <div className="dash-nav-img">
            <img src={Deal} alt="icon" className="dash-nav-icon" />
          </div>
          <span>{dashboardData.typesOfDeals.title}</span>
        </div>
        <div className="card-content-block">
          {dashboardData.typesOfDeals.items.map((item, idx) => (
            <div key={idx} className="value-box">
              <span>{item.label}</span> <strong>{item.value}</strong>
            </div>
          ))}
        </div>
      </div>
</div>

      {/* Business Growth Overview */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 res-w-100">
        <div className="xl:col-span-3 card-graph">
          <div className="flex justify-between items-center card-title">
            <div className="flex items-center gap-2">
              <img src={BusinessIcon} alt="icon" className="dash-nav-icon" />
              <span>Business Growth Overview</span>
            </div>
            <FilterDropdown
              icon={Calender}
              options={growthOptions}
              value={growthRange}
              onChange={setGrowthRange}
            />
          </div>

          <div className="mt-21">
            <BusinessGrowthChart data={growthData} />
          </div>

          <div className="flex gap-6 justify-center mt-4 text-sm">
            <div className="text-white flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span> Investment
            </div>
            <div className="text-white flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-500"></span> Revenue
            </div>
          </div>
        </div>

        {/* Register Investor */}

        <div className="xl:col-span-2 card-sec">
          <div className="card-title flex items-center gap-3">
            <div className="dash-nav-img">
              <img src={Invester} alt="icon" className="dash-nav-icon" />
            </div>
            <span>Registered Investors</span>
          </div>

          <div className="mt-5">
            <h3 className=" text-white card-sec-title">Master Investors</h3>

            <div className="grid grid-cols-2 gap-4 value-box value-box-margin-top value-box-margin-bottom">

              <div className="value-card">
                <span>Individual Investors</span>
                <strong>543</strong>
              </div>

              <div className="value-card">
                <span>NRI Investors</span>
                <strong>652</strong>
              </div>

            </div>
          </div>

          <div className="mt-4">
            <h3 className="text-white card-sec-title">Standard Investors</h3>

            <div className="grid grid-cols-2 gap-4 value-box value-box-margin-top">

              <div className="value-card">
                <span>Company Investors</span>
                <strong>587</strong>
              </div>

              <div className="value-card">
                <span>Individual Investors</span>
                <strong>482</strong>
              </div>

              <div className="value-card">
                <span>NRI Investors</span>
                <strong>2854</strong>
              </div>

              <div className="value-card">
                <span>Referral Users</span>
                <strong>200</strong>
              </div>

            </div>
          </div>

        </div>
      </div>

{/* Investor Acquisition + Average + Pending */}
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 w-full items-stretch">

  {/* Investor Acquisition */}
  <div className="bg-[#0F111A] rounded-3xl p-6 card-graph">
    <InvestorAcquisition />
  </div>

  {/* Average Deal Ratio */}
  <div className="bg-[#0F111A] rounded-3xl p-6 card-graph">
    <div className="flex justify-between items-center card-title">
      <span>Average Deal Ratio</span>
      <FilterDropdown
  icon={Calender}
  options={months}
  value={selectedMonth}
  onChange={setSelectedMonth}
/>
    </div>

    <AverageDealRatio value={45.7} />
  </div>


  {/* Pending Payout Details */}
  <div className="bg-[#0F111A] rounded-3xl p-6 card-sec">
    <div className="flex justify-between items-center card-title mb-4">
      <span>Pending Payout Details</span>
      <button className="date-tag">See All</button>
    </div>

    <div className="overflow-hidden rounded-xl border border-white/5">
      <table className="w-full text-white/80">
        <thead className="text-left">
          <tr className="h-12">
            <th className="px-4">Name</th>
            <th className="px-4">Type</th>
            <th className="px-4">Amount (₹)</th>
            <th className="px-4">Due Date</th>
          </tr>
        </thead>
        <tbody>
          {Array(8).fill(0).map((_, i) => (
            <tr
              key={i}
              className="h-12 border-t border-white/5 hover:bg-white/5 transition"
            >
              <td className="px-4">Nimesh Solanki</td>
              <td className="px-4">Individual</td>
              <td className="px-4">68,06,703</td>
              <td className="px-4">18-08-2025</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
 </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 w-full">

        {/* Top Investor’s */}
        <div className="bg-[#0F111A] rounded-3xl p-6 card-sec">
          <div className="flex justify-between items-center mb-4 card-title">
            <span>Top Investor's</span>
            <FilterDropdown
              options={["Individual Investor", "Company Investor", "NRI Investor"]}
              value={investorType}
              onChange={setInvestorType}
            />
          </div>

          {investors.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 mb-4">
              <img src={item.img} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <p className="font-size-18 text-white">{item.name}</p>
                <p className="font-size-16 text-gray-300">{item.amount}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Top Vendor’s */}
        <div className="bg-[#0F111A] rounded-3xl p-6 card-sec">
          <div className="flex justify-between items-center mb-4 card-title">
            <span className="">Top Vendor's</span>
            <FilterDropdown
              options={["Assured Vendor", "Unassured Vendor"]}
              value={vendorType}
              onChange={setVendorType}
            />
          </div>

          {vendors.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 mb-4">
              <img src={item.img} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <p className="font-size-18 text-white">{item.name}</p>
                <p className="font-size-16 text-gray-300">{item.amount}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Deal Expiring Soon */}
        <div className="bg-[#0F111A] rounded-3xl p-6 card-sec">
          <div className="flex justify-between items-center mb-4 card-title">
            <span className="">Deal Expiring Soon</span>
            <FilterDropdown
              options={["Assured Deal", "Unassured Deal"]}
              value={dealType}
              onChange={setDealType}
            />
          </div>

          {deals.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <img src={item.img} className="w-12 h-12 rounded-xl object-cover" />
                <div>
                  <p className="font-size-18 text-white">{item.name}</p>
                  <p className="font-size-16 text-gray-300">
                    Deal amount:- {item.amount}
                  </p>
                </div>
              </div>

              <span className="text-xs text-white">{item.date}</span>
            </div>
          ))}
        </div>
    </div>
    </div>
  );
};

export default Dashboard;
