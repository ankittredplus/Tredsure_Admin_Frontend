import SettingsRichText from "./SettingsRichText";

export default function SettingsForm({
  title,
  fields,
  form,
  setForm,
  handleSubmit,
  isEditing,
}) {
  const handleChange = (name, value) => {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="settings-card">
      <h3>{title}</h3>

      {fields.map((field) => (
        <div className="form-group" key={field.name}>
          <label>{field.label}</label>

          {field.type === "richtext" ? (
            <SettingsRichText
              value={form?.[field.name] || ""}
              onChange={(val) => handleChange(field.name, val)}
            />
          ) : field.type === "textarea" ? (
            <textarea
              placeholder={field.placeholder}
              value={form?.[field.name] || ""}
              onChange={(e) =>
                handleChange(field.name, e.target.value)
              }
            />
          ) : (
            <input
              type="text"
              placeholder={field.placeholder}
              value={form?.[field.name] || ""}
              onChange={(e) =>
                handleChange(field.name, e.target.value)
              }
            />
          )}
        </div>
      ))}

      <button className="save-btn" onClick={handleSubmit}>
        {isEditing ? "Update FAQ" : "Save"}
      </button>
    </div>
  );
}