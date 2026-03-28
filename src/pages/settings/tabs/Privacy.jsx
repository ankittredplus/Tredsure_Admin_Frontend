import { useState } from "react";
import SettingsForm from "../components/SettingsForm";
import SettingsList from "../components/SettingsList";
import OldTermsCard from "../components/OldTermsCard";
import VersionModal from "../components/VersionModal";

export default function PrivacyPolicy() {
  const [policyData, setPolicyData] = useState([
    {
      id: "1",
      question: "Data Collection",
      answer:
        "We collect personal information such as name, email, and usage data to improve our services and provide a better user experience...",
    },
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [currentEditId, setCurrentEditId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedVersion, setSelectedVersion] = useState(null);

  const policyActions = [
    { label: "Edit Policy", action: "edit" },
    { label: "Delete Policy", action: "delete" },
  ];

  const oldVersions = [
    {
      date: "26-11-2025",
      content:
        "This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform...",
    },
    {
      date: "26-11-2024",
      content: "Old privacy policy content 2024...",
    },
  ];

  const [form, setForm] = useState({
    policy: "",
  });

  const handleDelete = (id) => {
    setPolicyData((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEdit = (item) => {
    setIsEditing(true);
    setCurrentEditId(item.id);

    setForm({
      policy: item.content,
    });
  };

  const handleSubmit = () => {
    if (!form.policy.trim()) return;

    if (isEditing) {
      const updatedData = policyData.map((item) =>
        item.id === currentEditId
          ? { ...item, answer: form.policy }
          : item
      );

      setPolicyData(updatedData);
    } else {
      const newItem = {
        id: Date.now().toString(),
        question: "Privacy Policy",
        answer: form.policy,
      };

      setPolicyData((prev) => [newItem, ...prev]);
    }

    // reset
    setForm({ policy: "" });
    setIsEditing(false);
    setCurrentEditId(null);
  };

  const PAGE_TITLE = "Privacy Policy";

  const handleSelectVersion = (item) => {
    setSelectedVersion({
      title: PAGE_TITLE,
      date: item.date,
      content: item.content,
    });

    setModalOpen(true);
  };

  return (
    <div className="settings-grid">
      {/* LEFT FORM */}
      <SettingsForm
        title={isEditing ? "Edit Privacy Policy" : "Add a new Privacy Policy"}
        fields={[
          {
            name: "policy",
            label: "",
            type: "richtext",
            placeholder: "Enter Privacy Policy",
          },
        ]}
        form={form}
        setForm={setForm}
        handleSubmit={handleSubmit}
      />

      {/* RIGHT LIST */}
      <SettingsList
        title="Privacy Policy"
        data={policyData}
        actions={policyActions}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      <OldTermsCard
        title="Old Privacy Policy"
        items={oldVersions}
        onSelect={handleSelectVersion}
      />

      <VersionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        data={selectedVersion || {}}
      />
    </div>
  );
}