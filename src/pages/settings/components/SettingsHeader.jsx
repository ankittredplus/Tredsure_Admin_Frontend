export default function SettingsHeader({ tabs, activeTab, setActiveTab }) {
  return (
    <div className="settings-tabs">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          className={`settings-tab ${activeTab === tab.key ? "active" : ""}`}
          onClick={() => setActiveTab(tab.key)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}