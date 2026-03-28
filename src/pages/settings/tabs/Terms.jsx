import { useState } from "react";
import SettingsForm from "../components/SettingsForm";
import SettingsList from "../components/SettingsList";
import OldTermsCard from "../components/OldTermsCard";
import VersionModal from "../components/VersionModal";

export default function Terms() {
  const [termsData, setTermsData] = useState([
    {
      id: "1",
      question: "User Responsibilities",
      answer:
        "Users must ensure that all information provided during registration, onboarding, or while using the Platform is accurate, complete, and up to date...",
    },
  ]);
const [isEditing, setIsEditing] = useState(false);
const [currentEditId, setCurrentEditId] = useState(null);
const [modalOpen, setModalOpen] = useState(false);
const [selectedVersion, setSelectedVersion] = useState(null);
  const termsActions = [
    { label: "Edit Terms", action: "edit" },
    { label: "Delete Terms", action: "delete" },
  ];
const oldVersions = [
  {
    date: "26-11-2025",
    content: "This Service Level Agreement (SLA) outlines the operational standards, service commitments, and performance expectations between the Platform (“Service Provider”) and its registered users (“Clients”).The purpose of this agreement is to establish a clear understanding of service quality, availability, support structure, and responsibilities to ensure smooth, consistent, and reliable platform operations.While this document serves as a template, it provides a framework for transparency and accountability across all service interactions.",
  },
  {
    date: "26-11-2024",
    content: "Old terms content 2024...",
  },
];
  const handleDelete = (id) => {
    setTermsData((prev) => prev.filter((item) => item.id !== id));
  };
const [form, setForm] = useState({
  terms: "",
});
const handleEdit = (item) => {
  setIsEditing(true);
  setCurrentEditId(item.id);

  setForm({
    terms: item.content, // important
  });
};
const handleSubmit = () => {
  if (!form.terms.trim()) return;

  if (isEditing) {
    const updatedData = termsData.map((item) =>
      item.id === currentEditId
        ? { ...item, answer: form.terms }
        : item
    );

    setTermsData(updatedData);
  } else {
    const newItem = {
      id: Date.now().toString(),
      question: "Terms & Condition",
      answer: form.terms,
    };

    setTermsData((prev) => [newItem, ...prev]);
  }

  // reset
  setForm({ terms: "" });
  setIsEditing(false);
  setCurrentEditId(null);
};
const PAGE_TITLE = "Terms & Condition";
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
   title={isEditing ? "Edit Terms" : "Add a new Terms & Condition"}
  fields={[
    {
      name: "terms",
      label: "",
      type: "richtext",
      placeholder: "Enter Terms & Condition",
    },
  ]}
  form={form}          
  setForm={setForm}        
  handleSubmit={handleSubmit} 
/>

      {/* RIGHT LIST */}
      <SettingsList
        title="Terms & Condition"
        data={termsData}
        actions={termsActions}
        onDelete={handleDelete}
        onEdit={handleEdit} 
      />
<OldTermsCard
  title="Old Terms & Condition"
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