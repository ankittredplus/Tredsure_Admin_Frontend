import "./CreateUserModal.css";
import { useState, useContext } from "react";
import { UserContext } from "../../../context/UserContext";
import UserIcon from "../../../assets/images/user.png";
import LockIcon from "../../../assets/images/lock.png";
import MailIcon from "../../../assets/images/mail.png";
import PhoneIcon from "../../../assets/images/callcalling.png";
import UploadIcon from "../../../assets/images/upload.png";
import ManIcon from "../../../assets/images/man.png";
import DesignationIcon from "../../../assets/images/designation.png";

const CreateUserModal = ({ onClose }) => {
  const { addUser } = useContext(UserContext);
  const [form, setForm] = useState({
    name: "",
    employeeId: "",
    designation: "",
    email: "",
    password: "",
    mobile: "",
    purpose: "",
    photo: null,
    kyc: null,
  });

  const [errors, setErrors] = useState({});

  // 🔥 Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;

    // Phone validation (only numbers)
    if (name === "mobile" && !/^\d*$/.test(value)) return;

    setForm({ ...form, [name]: value });
  };

  // 🔥 File Upload
  const handleFileChange = (e, field) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, [field]: file });
    }
  };

  // 🔥 Validation
  const validate = () => {
    let newErrors = {};

    if (!form.name.trim()) newErrors.name = "Full name is required";
    if (!form.employeeId.trim()) newErrors.employeeId = "Employee ID required";
    if (!form.designation.trim()) newErrors.designation = "Designation required";

    if (!form.email) {
      newErrors.email = "Email required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!form.password) newErrors.password = "Password required";

    if (!form.mobile) {
      newErrors.mobile = "Mobile number required";
    } else if (form.mobile.length !== 10) {
      newErrors.mobile = "Must be 10 digits";
    }

    if (!form.photo) newErrors.photo = "User photo required";
    if (!form.kyc) newErrors.kyc = "KYC document required";
    if (!form.purpose.trim()) {
  newErrors.purpose = "Purpose of access is required";
}
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  //Submit
  const handleSubmit = async () => {
    if (!validate()) return;
    let photoBase64 = null;
    if (form.photo) {
      photoBase64 = await convertToBase64(form.photo);
    }
    addUser({
      name: form.name,
      email: form.email,
      designation: form.designation,
      mobile: form.mobile,
      profileImage: photoBase64,
    });

    onClose();
  };

  return (
    <div className="cu-overlay">
      <div className="cu-modal">

        <div className="cu-header">
          <h2>Create User</h2>
        </div>

        <div className="cu-form">

          {/* ROW 1 */}
          <div className="cu-row">
            <div className="cu-field">
              <label>Full Name</label>
              <div className="cu-input">
                <img src={UserIcon} />
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter first name"
                />
              </div>
              {errors.name && <span className="error">{errors.name}</span>}
            </div>

            <div className="cu-field">
              <label>Employee ID</label>
              <div className="cu-input">
                <img src={LockIcon} />
                <input
                  name="employeeId"
                  value={form.employeeId}
                  onChange={handleChange}
                  placeholder="Enter user employee id"
                />
              </div>
              {errors.employeeId && <span className="error">{errors.employeeId}</span>}
            </div>

            <div className="cu-field">
              <label>Designation</label>
              <div className="cu-input">
                <img src={DesignationIcon} />
                <input
                  name="designation"
                  value={form.designation}
                  onChange={handleChange}
                  placeholder="Enter user designation"
                />
              </div>
              {errors.designation && <span className="error">{errors.designation}</span>}
            </div>
          </div>

          {/* ROW 2 */}
          <div className="cu-row">
            <div className="cu-field">
              <label>Official Email ID</label>
              <div className="cu-input">
                <img src={MailIcon} />
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Enter user email id"
                />
              </div>
              {errors.email && <span className="error">{errors.email}</span>}
            </div>

            <div className="cu-field">
              <label>Password</label>
              <div className="cu-input">
                <img src={LockIcon} />
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter user password"
                />
              </div>
              {errors.password && <span className="error">{errors.password}</span>}
            </div>

            <div className="cu-field">
              <label>Mobile Number</label>
              <div className="cu-input">
                <img src={PhoneIcon} />
                <input
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  placeholder="Enter user number"
                  maxLength={10}
                />
              </div>
              {errors.mobile && <span className="error">{errors.mobile}</span>}
            </div>
          </div>

          {/* ROW 3 */}
          <div className="cu-row">
            <div className="cu-field">
              <label>User Photo</label>
              <label className="cu-input upload">
                <img src={UploadIcon} />
                <span>{form.photo ? form.photo.name : "Upload user photo"}</span>
                <input
                  type="file"
                  hidden
                  onChange={(e) => handleFileChange(e, "photo")}
                />
              </label>
              {errors.photo && <span className="error">{errors.photo}</span>}
            </div>

            <div className="cu-field">
              <label>Purpose of Access</label>             
              <div className="cu-input">
                <img src={ManIcon} />
                <input
                  name="purpose"
                  value={form.purpose}
                  onChange={handleChange}
                  placeholder="To manage and monitor platform"
                  maxLength={60}
                />
              </div>

              {errors.purpose && (
                <span className="error">{errors.purpose}</span>
              )}
            </div>

            <div className="cu-field">
              <label>Upload KYC doc</label>
              <label className="cu-input upload">
                <img src={UploadIcon} />
                <span>{form.kyc ? form.kyc.name : "Upload user KYC doc"}</span>
                <input
                  type="file"
                  hidden
                  onChange={(e) => handleFileChange(e, "kyc")}
                />
              </label>
              {errors.kyc && <span className="error">{errors.kyc}</span>}
            </div>
          </div>

        </div>

        {/* ACTIONS */}
        <div className="cu-actions">
          <button className="cu-create" onClick={handleSubmit}>
            Create Now
          </button>
          <button className="cu-cancel" onClick={onClose}>
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
};

export default CreateUserModal;