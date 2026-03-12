import React, { useState } from "react";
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


const dashboardData = {
  financialSnapshot: {
    title: "Financial Snapshot",
    items: [
      { label: "Invoiced Value", value: "₹ 50,00,000,000" },
      { label: "Outstanding Invoices", value: "₹ 10,00,000,000" },
      { label: "Invoice Count", value: "145" },
      { label: "Completed Payouts", value: "₹ 90,00,000,000" },
      { label: "Pending Payouts", value: "₹ 80,000,000,000" },
      { label: "Earned Platform Fees", value: "₹ 15,000,000" },
    ],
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
  { month: "April", investor: 75, investment: 25, revenue: 5 },
  { month: "May", investor: 85, investment: 65, revenue: 35 },
  { month: "June", investor: 40, investment: 25, revenue: 10 },
  { month: "July", investor: 120, investment: 65, revenue: 45 },
  { month: "August", investor: 140, investment: 90, revenue: 60 },
  { month: "September", investor: 100, investment: 70, revenue: 50 },
  { month: "October", investor: 80, investment: 55, revenue: 40 },
  { month: "November", investor: 130, investment: 95, revenue: 70 },
];

const Dashboard = () => {
  const [startMonth, setStartMonth] = useState(new Date("2025-04-01"));
  const [endMonth, setEndMonth] = useState(new Date("2025-07-01"));
  const [showMonthPicker, setShowMonthPicker] = useState(false);

  const [startSingleMonth, setStartSingleMonth] = useState(new Date("2025-04-01"));
  const [showSingleMonthPicker, setShowSingleMonthPicker] = useState(false);

  const [startYear, setStartYear] = useState(new Date("2024-01-01"));
  const [endYear, setEndYear] = useState(new Date("2025-01-01"));
  const [showYearPicker, setShowYearPicker] = useState(false);

  const [investorType, setInvestorType] = useState("Individual");
  const [vendorType, setVendorType] = useState("Assured");
  const [dealType, setDealType] = useState("Assured");


  const growthData = allGrowthData.filter((item) => {
    const monthIndex = monthList.indexOf(item.month);
    const startIndex = startMonth.getMonth();
    const endIndex = endMonth.getMonth();
    return monthIndex >= startIndex && monthIndex <= endIndex;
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

  return (
    <div className="dashboard-grid">
  <div className="dashboard-top-row">

      {/* Financial Snapshot */}
      <div className="card financial-card">
        <div className="card-title">
          <div className="dash-nav-img">
            <img src={Finacial} alt="icon" className="dash-nav-icon" />
          </div>
          <span>{dashboardData.financialSnapshot.title}</span>

          <div
            className="date-tag flex items-center gap-3 cursor-pointer"
            onClick={() => setShowYearPicker(true)}
          >
            <img src={Calender} alt="calendar" />
            {startYear.getFullYear()} - {endYear.getFullYear()}
          </div>
        </div>

        <div className="card-content">
          {dashboardData.financialSnapshot.items.map((item, idx) => (
            <div key={idx} className="value-box">
              <span>{item.label}</span> <strong>{item.value}</strong>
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
              <span>{item.label}</span> <strong>{item.value}</strong>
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
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 res-w-100">
        <div className="xl:col-span-3 card-graph">
          <div className="flex justify-between items-center card-title">
            <span>Business Growth Overview</span>
            <div
              className="date-tag flex items-center gap-3 cursor-pointer"
              onClick={() => setShowMonthPicker(true)}
            >
              <img src={Calender} alt="calendar" />
              {startMonth.toLocaleString("default", { month: "long" })} -{" "}
              {endMonth.toLocaleString("default", { month: "long" })}
            </div>
          </div>

          <BusinessGrowthChart data={growthData} />

          <div className="flex gap-6 justify-center mt-4 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-blue-500"></span> Investor timeline
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500"></span> Investment timeline
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-purple-500"></span> Revenue timeline
            </div>
          </div>

        </div>
        <div className="xl:col-span-1 card-sec">
          <div className="card-title flex items-center gap-3">
            <div className="dash-nav-img">
              <img src={Invester} alt="icon" className="dash-nav-icon" />
            </div>
            <span>Registered Investors</span>
          </div>

          <div className="mt-5">
            <h3 className="card-sec-title">Master Investors</h3>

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
            <h3 className="card-sec-title">Standard Investors</h3>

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
      <div
        className="date-tag flex items-center gap-3 cursor-pointer"
        onClick={() => setShowSingleMonthPicker(true)}
      >
        <img src={Calender} alt="calendar" />
        {startSingleMonth.toLocaleString("default", { month: "long" })}
      </div>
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
            <th className="px-4">Role</th>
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
              options={["Individual", "Company", "NRI"]}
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
              options={["Assured", "Unassured"]}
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
              options={["Assured", "Unassured"]}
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
                    Deal amount: {item.amount}
                  </p>
                </div>
              </div>

              <span className="text-xs text-gray-400">{item.date}</span>
            </div>
          ))}
        </div>
    </div>
    </div>
  );
};

export default Dashboard;
