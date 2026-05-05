import React from "react";
import { useState } from "react";
import SettingsForm from "../components/SettingsForm";
import SettingsList from "../components/SettingsList";

export default function FAQ() {
  const [faqData, setFaqData] = useState([
    {
      id: "1",
      question: "Will my personal financial information be shared with third-party clients?",
      answer:
        "Tred+ is an ISO 27001:2013 certified private entity that deals with secure information from clients. The ISO certification further validates our high standards.",
    },
    {
      id: "2",
      question: "What is the Tred+ payment policy for business?",
      answer:
        "All invoices listed on the Tred+ platform on behalf of the company are purchased by our network of investors. The profits derived from this instrument are considered income for these investors and hence subject to a 10% TDS under Section 194A of the IT Act, Government of India. According to our TDS Payment Policy, Tred+ will deduct the TDS amount owing from the entire payment but will not deposit it on behalf of the business's Company. Partners will be obliged to deposit their respective TDS liabilities with the Income Tax Authority on a regular basis, before the due date. Furthermore, any TDS deposited must be allocated to the Investor's PAN by the end of each quarter. To make this process more manageable, Tred+ will give all essential information, including TDS obligations, as well as Investor details such as PAN number and amounts to be distributed via the Tred+ Dashboard on an as-needed basis.  Tred+ will commence the reimbursement of the TDS amount withheld once the partners submit Form 16 for each quarter after a fast internal review of the submitted Form 16.  Please keep in mind that Tred+ will not repay the withheld money until we receive Form 16 for the prior quarter.",
    },
    {
      id: "3",
      question: "What if Tred+ goes out of business?",
      answer:
        "Tred+, in partnership with their partner bank, facilitated the formation of an escrow account for each individual member. All funds are sent through these escrow accounts. In the event that Tred+ is liquidated for any financial or legal reason, any funds in a member's escrow account will be restored to their individual owners immediately. At no point during the procedure will the money be moved to Tred+'s account (except for service fees and government taxes)."
    },
    {
      id: "4",
      question: "Will my balance sheet be affected by Tred+'s invoice discounting facility?",
      answer:
        "No. We provide a no-obligation bill discounting service. The working capital is obtained through invoices; thus, it has no effect on your balance sheet.",
    },
  ]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentEditId, setCurrentEditId] = useState(null);
  const faqActions = [
    { label: "Edit FAQ", action: "edit" },
    { label: "Delete FAQ", action: "delete" },
  ];

  const handleDelete = (id) => {
    setFaqData((prev) => prev.filter((item) => item.id !== id));
  };
  const handleEdit = (item) => {
    setIsEditing(true);
    setCurrentEditId(item.id);

    setForm({
      question: item.title,
      answer: item.content,
    });
  };
  const [form, setForm] = useState({
    question: "",
    answer: "",
  });
  const handleSubmit = () => {
    if (isEditing) {
      const updatedData = faqData.map((item) =>
        item.id === currentEditId
          ? { ...item, ...form }
          : item
      );

      setFaqData(updatedData);
    } else {
      const newItem = {
        id: Date.now().toString(),
        ...form,
      };

      setFaqData([...faqData, newItem]);
    }

    // reset
    setForm({ question: "", answer: "" });
    setIsEditing(false);
    setCurrentEditId(null);
  };

  return (
    <div className="settings-grid">
      <SettingsForm
        title={isEditing ? "Edit FAQ" : "Add FAQ’s"}
        fields={[
          { name: "question", label: "Question", placeholder: "Enter Your Question" },
          { name: "answer", label: "Answer", type: "richtext", placeholder: "Enter Your Answer" },
        ]}
        form={form}
        setForm={setForm}
        handleSubmit={handleSubmit}
        isEditing={isEditing}
      />

      <SettingsList title="Live FAQ’s" data={faqData} actions={faqActions} onDelete={handleDelete} onEdit={handleEdit} />
    </div>
  );
}