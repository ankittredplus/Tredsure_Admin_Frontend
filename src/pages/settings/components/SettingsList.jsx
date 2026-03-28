import SettingsCard from "./SettingsCard";

export default function SettingsList({ title, data, actions, onDelete, onEdit  }) {
  return (
    <div className="settings-card">
      <h3>{title}</h3>

      <div className="settings-list">
        {data.map((item) => (
          <SettingsCard
            key={item.id}
            id={item.id}
            title={item.question || item.title}
            content={item.answer || item.content}
            actions={actions}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}