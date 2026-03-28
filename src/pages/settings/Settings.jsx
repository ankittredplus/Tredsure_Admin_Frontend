import { useState } from "react";
import "./Settings.css";
import { SETTINGS_TABS } from "./config/settingsTabs";
import SettingsHeader from "./components/SettingsHeader";
import FAQ from "./tabs/FAQ";
import SLA from "./tabs/SLA";
import Terms from "./tabs/Terms";
import Privacy from "./tabs/Privacy";
import BusinessCategory from "./tabs/BusinessCategory";
import Occupation from "./tabs/Occupation";
import CompanyType from "./tabs/CompanyType";
import IncomeSlab from "./tabs/IncomeSlab";
import Contact from "./tabs/Contact";

const TAB_COMPONENTS = {
  faq: FAQ,
  sla: SLA,
  terms: Terms,
  privacy: Privacy,
  business: BusinessCategory,
  occupation: Occupation,
  company: CompanyType,
  income: IncomeSlab,
  contact: Contact,
};

export default function Settings() {
  const [activeTab, setActiveTab] = useState("faq");

  const ActiveComponent = TAB_COMPONENTS[activeTab];

  return (
    <div className="settings">
      <SettingsHeader
        tabs={SETTINGS_TABS}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      <div className="settings-body">
        <ActiveComponent />
      </div>
    </div>
  );
}