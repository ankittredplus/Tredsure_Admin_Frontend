import "./Common.css";
import "@fontsource/saira";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import StandardInvestor from "./pages/Investor/StandardInvestor/StandardInvestor";
import MainLayout from "./components/MainLayout/MainLayout";
import NotificationPage from "./pages/Notification/NotificationPage";
import VendorDetails from "./pages/Vendors/Shared/VendorDetails/VendorDetails";
import VendorDeals from "./pages/Vendors/Shared/VendorDeals/VendorDeals";
import VendorFinancials from "./pages/Vendors/Shared/VendorFinancials/VendorFinancials";
import CreateVendor from "./pages/Vendors/Shared/CreateVendor/CreateVendor";
import BroadcastCenter from "./pages/Broadcast/BroadcastCenter";
import InvestorDetailsIndividual from "./pages/Investor/Shared/InvestorDetails/InvestorDetailsIndividual";
import InvestorDetailsNRI from "./pages/Investor/Shared/InvestorDetails/InvestorDetailsNRI";
import InvestorDetailsCompany from "./pages/Investor/Shared/InvestorDetails/InvestorDetailsCompany";
import InvestorDeals from "./pages/Investor/Shared/InvestorDeals/InvestorDeals";
import InvestorSubmission from "./pages/Investor/Shared/InvestorSubmission/InvestorSubmission";
import ReferralListing from "./pages/Investor/Shared/ReferralListing/ReferralListing";
import Profile from "./pages/Profile/Profile";
import NetEarnings from "./pages/NetEarnings/NetEarnings";
import MasterInvestor from "./pages/Investor/MasterInvestor/MasterInvestor";
import BroadcastHistory from "./pages/Broadcast/BroadcastHistory";
import BroadcastSchedule from "./pages/Broadcast/BroadcastSchedule";
import BroadcastAddCategory from "./pages/Broadcast/BroadcastAddCategory";
import CalendarPage from "./pages/Calendar/CalendarPage";
import UnassuredVendors from "@pages/Vendors/UnassuredVendors/UnassuredVendors"
import BlacklistedVendors from "@pages/Vendors/BlacklistedVendors/BlacklistedVendors";
import Referee from "./pages/Investor/Shared/Referee/Referee";
import InvestorListing from "./pages/Investor/Shared/InvestorListing/InvestorListing";
import ReferralInvestor from "./pages/Investor/ReferralInvestor/ReferralInvestor";
import ReferralListingOfReferralInvestor from "./pages/Investor/ReferralInvestor/ReferralListingOfReferralInvestor";
import DealsListing from "./pages/Deals/DealsListing";
import DealDetail from "./pages/Deals/DealDetails/DealDetail";
import CreateDeal from "./pages/Deals/CreateDeal/CreateDeal";
import TransactionLedger from "./pages/TransactionLedger/TransactionLedger";
import AdminWallet from "./pages/Payout/AdminWallet/AdminWallet";
import Repayment from "./pages/Payout/Repayment/Repayment";
import RepaymentDetail from "./pages/Payout/Repayment/RepaymentDetail";
import PastRepayment from "./pages/Payout/Repayment/PastRepayment";
import PastRepaymentDetail from "./pages/Payout/Repayment/PastRepaymentDetail";
import EarlyRepayment from "./pages/Payout/EarlyRepayment/EarlyRepayment";
import EarlyRepaymentDetail from "./pages/Payout/EarlyRepayment/EarlyRepaymentDetail";
import PastEarlyRepayment from "./pages/Payout/EarlyRepayment/PastEarlyRepayment";
import PastEarlyRepaymentDetail from "./pages/Payout/EarlyRepayment/PastEarlyRepaymentDetail";
import ContactSupport from "./pages/ContactSupport/ContactSupport";
import Permission from "./pages/Permission/Permission";
import UserAccess from "./pages/Permission/UserAccess";
import Reports from "./pages/Reports/Reports";
import Settings from "./pages/settings/Settings";
import ProtectedRoute from "./routes/ProtectedRoute";

const Login = lazy(() => import("./pages/Authentication/Login/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));
const ForgotPassword = lazy(() => import("./pages/Authentication/ForgotPassword/ForgotPassword"));
const ResetPassword = lazy(() => import("./pages/Authentication/ResetPassword/ResetPassword"));
const OtpVerification = lazy(() => import("./pages/Authentication/OtpVerification/OtpVerification"));
const AssuredVendors = lazy(() => import("./pages/Vendors/AssuredVendors/AssuredVendors"));
const NoAccess = lazy(() => import("./pages/Authentication/NoAccess/NoAccess"));

function App() {
  return (
    <Router>
      <Suspense fallback={<div>Loading...</div>}>
       <Routes>
          {/* AUTH ROUTES */}
          <Route path="/" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/otp-verification" element={<OtpVerification />} />
          <Route path="/no-access" element={<NoAccess />} />
          {/* APP ROUTES WITH SIDEBAR */}
          <Route element={<MainLayout />}>
            <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute module="Dashboard">
                    <Dashboard />
                  </ProtectedRoute>
                } 
            />
            <Route 
              path="/vendor/assured-vendors" 
              element={
                <ProtectedRoute module="Vendor" subModule="AssuredVendors">
                  <AssuredVendors />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/net-earnings" 
              element={
                <ProtectedRoute module="NetEarnings">
                  <NetEarnings />
                </ProtectedRoute>
              } 
            />
            <Route path="/vendor/:vendorType/:id" element={<VendorDetails />} />
            <Route path="/vendor/:vendorType/:id/deals" element={<VendorDeals />} />
            <Route path="/vendor/:vendorType/:id/financials/:year" element={<VendorFinancials />} />
            <Route path="/vendors/create" element={<CreateVendor />} />
            <Route path="/vendors/edit/:id" element={<CreateVendor />} />
            <Route path="/broadcast-center" element={<BroadcastCenter />} />
            <Route path="/notification" element={<NotificationPage />} />
            <Route
              path="/investor/standard"
              element={
                <ProtectedRoute module="Investor" subModule="StandardInvestor">
                  <StandardInvestor />
                </ProtectedRoute>
              }
            />
            <Route path="/investor/details" element={<StandardInvestor />} />
            <Route path="/investor/details/individual" element={<InvestorDetailsIndividual />} />
            <Route path="/investor/details/company" element={<InvestorDetailsCompany />} />
            <Route path="/investor/details/nri" element={<InvestorDetailsNRI />} />
            <Route path="/investor/details/deals" element={<InvestorDeals />} />
            <Route path="/investor/submission" element={<InvestorSubmission />} />
            <Route path="/investor/referral-listing" element={<ReferralListing />} />
            <Route path="/profile" element={<Profile />} />
            <Route
              path="/investor/master"
              element={
                <ProtectedRoute module="Investor" subModule="MasterInvestor">
                  <MasterInvestor />
                </ProtectedRoute>
              }
            />
            <Route path="/broadcast-history" element={<BroadcastHistory />} />
            <Route path="/broadcast-schedule" element={<BroadcastSchedule />} />
            <Route path="/broadcast-add-category" element={<BroadcastAddCategory />} />
            <Route path="/Calendar" element={<CalendarPage />} />      
            <Route
              path="/vendor/unassured-vendors"
              element={
                <ProtectedRoute module="Vendor" subModule="UnassuredVendors">
                  <UnassuredVendors />
                </ProtectedRoute>
              }
            />
            <Route
              path="/vendor/blacklisted-vendors"
              element={
                <ProtectedRoute module="Vendor" subModule="Blacklisted">
                  <BlacklistedVendors />
                </ProtectedRoute>
              }
            />
            <Route path="/investor/referral-listing/referee" element={<Referee />} />
            <Route path="/investor/details/master" element={<InvestorDetailsIndividual />} />
            <Route path="/investor/details/referrals" element={<InvestorDetailsIndividual />} />
            <Route path="/investor/listing" element={<InvestorListing />} />
            <Route
              path="/investor/referrals"
              element={
                <ProtectedRoute module="Investor" subModule="Referrals">
                  <ReferralInvestor />
                </ProtectedRoute>
              }
            />
            <Route path="/investor/referral/details/deals" element={<InvestorDeals />} />
            <Route path="/investor/referral/listing" element={<ReferralListingOfReferralInvestor />} />
            <Route path="/investor/referral/listing/referee" element={<Referee />} />
            <Route
              path="/deals/:type"
              element={
                <ProtectedRoute module="Deal">
                  <DealsListing />
                </ProtectedRoute>
              }
            />
            <Route path="/deals/:type/detail/:id" element={<DealDetail />} />
            <Route path="/deals/create" element={<CreateDeal />} />
            <Route
              path="/transaction-ledger"
              element={
                <ProtectedRoute module="TransactionLedger">
                  <TransactionLedger />
                </ProtectedRoute>
              }
            />
            <Route
              path="/wallet"
              element={
                <ProtectedRoute module="Payouts" subModule="AdminWallet">
                  <AdminWallet />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payout/repayment"
              element={
                <ProtectedRoute module="Payouts" subModule="Repayment">
                  <Repayment />
                </ProtectedRoute>
              }
            />
            <Route path="/payout/repayment/detail" element={<RepaymentDetail />} />
            <Route path="/payout/repayment/past" element={<PastRepayment />} />
            <Route
              path="/payout/earlyrepayment"
              element={
                <ProtectedRoute module="Payouts" subModule="EarlyRepayment">
                  <EarlyRepayment />
                </ProtectedRoute>
              }
            />
            <Route path="/payout/earlyrepayment/past" element={<PastEarlyRepayment />} />
            <Route path="/payout/earlyrepayment/detail" element={<EarlyRepaymentDetail />} />
            <Route
              path="/contactsupport"
              element={
                <ProtectedRoute module="Contact&Support">
                  <ContactSupport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/permission"
              element={
                <ProtectedRoute module="Permission">
                  <Permission />
                </ProtectedRoute>
              }
            />
            <Route path="/permission/useraccess" element={<UserAccess />} />
            <Route
              path="/reports"
              element={
                <ProtectedRoute module="Reports">
                  <Reports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute module="Setting">
                  <Settings />
                </ProtectedRoute>
              }
            />
            <Route path="/payout/repayment/past/detail" element={<PastRepaymentDetail />} />
            <Route path="/payout/earlyrepayment/past/detail" element={<PastEarlyRepaymentDetail />} />
          </Route>
       </Routes>
      </Suspense>
      <ToastContainer
        position="bottom-left"
        autoClose={2500}
        hideProgressBar
        closeButton={false}
        toastStyle={{
          background: "transparent",
          boxShadow: "none",
          padding: 0,
        }}
      />
    </Router>
  );
}

export default App;
