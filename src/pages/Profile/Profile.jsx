import "./Profile.css";
import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginPassword from "./LoginPassword/LoginPassword";
import { UserContext } from "../../context/UserContext";
import Ankit from "../../assets/images/ankit.png";
import EditIcon from "../../assets/images/edit.png";
import defaultAvatar from "../../assets/images/default-avatar.png";
import VerifiedLong from "../../assets/images/verifiedlong.png";
import ArrowRight from "../../assets/images/arrowright.png";
import UserIcon from "../../assets/images/user.png";
import DesignationIcon from "../../assets/images/user.png";
import MailIcon from "../../assets/images/mail.png";
import LocationIcon from "../../assets/images/address.png";
import AddressIcon from "../../assets/images/address.png";
import PhoneIcon from "../../assets/images/phone.png";
import CalendarIcon from "../../assets/images/calendarcreate.png";

const Profile = () => {
  const navigate = useNavigate();
  const { currentUser, setCurrentUser, updateUser } = useContext(UserContext);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("confirm");
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [gender, setGender] = useState("Male");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("Maple tred Center, Memnagar, Ahmedabad");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [location, setLocation] = useState("Maple tred Center, Memnagar, Ahmedabad");
  const [postal, setPostal] = useState("380052");
  const [errors, setErrors] = useState({});
  const [activeTab, setActiveTab] = useState("personal");
  const [emailVerified, setEmailVerified] = useState(true);
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const base64 = await convertToBase64(file);

    const updatedUser = {
      ...currentUser,
      profileImage: base64,
    };

    setCurrentUser(updatedUser);
    updateUser(updatedUser);
  };
  const getProfileImage = (user) => {
    if (user?.designation === "Super Admin") {
      return Ankit;
    }

    return user?.profileImage || defaultAvatar;
  };
  const handleSubmit = () => {
    let newErrors = {};

    if (!name) newErrors.name = "Name is required";
    if (!email.includes("@")) newErrors.email = "Invalid email";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form Submitted");
    }
  };
  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name || "");
      setDesignation(currentUser.designation || "");
      setEmail(currentUser.email || "");
      setPhone(currentUser.mobile || "");
    }
  }, [currentUser]);
  return (
    <div className="profile-wrapper">
      <div className="profile-page">
        <div className="profile-glass">
          <div className="profile-layout">
            {/* LEFT PROFILE CARD (OUTSIDE BOX) */}
            <div className="profile-sidebar-card">
              <div className="avatar-wrapper">
                <img
                  src={getProfileImage(currentUser)}
                  onError={(e) => (e.target.src = defaultAvatar)}
                  alt="profile"
                />
                <input
                  type="file"
                  hidden
                  id="profileUpload"
                  onChange={handleImageChange}
                />
                <div
                  className="edit-btn"
                  onClick={() => document.getElementById("profileUpload").click()}
                >
                  <img src={EditIcon} alt="edit" />
                </div>
              </div>
              <h3>{currentUser?.name}</h3>
              <p>{currentUser?.designation}</p>
              <div className="profile-tabs">
                <div
                  className={`tab ${activeTab === "personal" ? "active" : ""}`}
                  onClick={() => setActiveTab("personal")}
                >
                  <span>Personal Information</span>
                  <img src={ArrowRight} alt="arrow" className="arrow-icon" />
                </div>

                <div
                  className={`tab ${activeTab === "login" ? "active" : ""}`}
                  onClick={() => setActiveTab("login")}
                >
                  <span>Login & Password</span>
                  <img src={ArrowRight} className="arrow-icon" />
                </div>

                <div
                  className={`tab ${activeTab === "devices" ? "active" : ""}`}
                  onClick={() => setActiveTab("devices")}
                >
                  <span>Connected Devices</span>
                  <img src={ArrowRight} className="arrow-icon" />
                </div>

                <div
                  className="tab"
                  onClick={() => {
                    setModalType("confirm");
                    setShowModal(true);
                  }}
                >
                  <span>Logout</span>
                  <img src={ArrowRight} className="arrow-icon" />
                </div>
              </div>
            </div>
            {/* RIGHT OUTER GLASS BOX */}
            <div className="profile-glass">
              <div className="profile-content">
                {activeTab === "personal" && (
                  <>
                    <h2>Personal Information</h2>
                    <div className="form-grid">
                      {/* Replace the two separate Name and Designation form-groups with: */}
                      <div className="name-designation-row">
                        <div className="form-group">
                          <label>Name</label>
                          <div className="input-with-icon">
                            <img
                              src={UserIcon}
                              style={{ filter: "brightness(0) invert(1)" }}
                              alt=""
                              className="input-icon"
                            />
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                          </div>
                          {errors.name && <span className="error">{errors.name}</span>}
                        </div>

                        <div className="form-group">
                          <label>Designation</label>
                          <div className="input-with-icon">
                            <img src={DesignationIcon} style={{ filter: "brightness(0) invert(1)" }}  alt="" className="input-icon" />
                            <input type="text" value={designation} onChange={(e) => setDesignation(e.target.value)} />
                          </div>
                        </div>
                      </div>

                      {/* Gender */}
                      <div className="form-group gender-full">
                        <label>Gender</label>
                        <div className="gender-container">
                          {["Male", "Female", "Other"].map((g) => (
                            <div
                              key={g}
                              className={`gender-option ${gender === g ? "active" : ""}`}
                              onClick={() => setGender(g)}
                            >
                              <span className="radio-icon">
                                <span className="inner-dot"></span>
                              </span>
                              {g}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Mail */}
                      <div className="form-group full">
                        <label>Mail Id</label>

                        <div className="input-with-icon">
                          <img src={MailIcon} style={{ filter: "brightness(0) invert(1)" }}  alt="" className="input-icon" />

                          <input
                            type="email"
                            value={email}
                            onChange={(e) => {
                              setEmail(e.target.value);
                              setEmailVerified(false);
                            }}
                          />

                          {/* {emailVerified && (
                            <img
                              src={VerifiedLong}
                              alt="verified"
                              className="verified-img"
                            />
                          )} */}
                        </div>

                        {errors.email && <span className="error">{errors.email}</span>}
                      </div>

                      {/* Address */}
                      <div className="form-group full">
                        <label>Address</label>

                        <div className="input-with-icon">
                          <img src={AddressIcon} alt="" className="input-icon" />

                          <input
                            type="text"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="two-col-group">

                        {/* Phone */}
                        <div className="form-group">
                          <label>Phone Number</label>
                          <div className="input-with-icon">
                            <img src={PhoneIcon} alt="" className="input-icon" />
                            <input
                              type="text"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                            />
                          </div>
                        </div>

                        {/* Date of Birth */}
                        <div className="form-group">
                          <label>Date of Birth</label>
                          <div className="input-with-icon">
                            <img src={CalendarIcon} alt="" className="input-icon" />
                            <input
                              type="date"
                              className={`dob-input ${dob ? "date-filled" : ""}`}
                              value={dob}                             
                              onChange={(e) => setDob(e.target.value)}
                              max={new Date().toISOString().split("T")[0]}
                            />
                          </div>
                        </div>

                        {/* Location */}
                        <div className="form-group">
                          <label>Location</label>
                          <div className="input-with-icon">
                            <img src={LocationIcon} alt="" className="input-icon" />
                            <input
                              type="text"
                              value={location}
                              onChange={(e) => setLocation(e.target.value)}
                            />
                          </div>
                        </div>

                        {/* Postal Code */}
                        <div className="form-group">
                          <label>Postal Code</label>
                          <div className="input-with-icon">
                            <img src={LocationIcon} alt="" className="input-icon" />
                            <input
                              type="text"
                              value={postal}
                              onChange={(e) => setPostal(e.target.value)}
                            />
                          </div>
                        </div>

                      </div>
                      <div className="action-buttons">
                        <button className="btn-cancel">Discard Changes</button>
                        <button className="btn-save" onClick={handleSubmit}>
                          Save Changes
                        </button>
                      </div>
                    </div>  {/* ✅ closes form-grid */}
                  </>
                )}
                {activeTab === "login" && <LoginPassword />}
                {activeTab === "devices" && (
                  <div className="devices-card">
                    <h2>Connected Devices</h2>

                    <div className="devices-table">
                      <div className="devices-header">
                        <span>Device Name</span>
                        <span>Browser</span>
                        <span>Location</span>
                        <span>Last Active</span>
                        <span>Action</span>
                      </div>

                      <div className="devices-row">
                        <span>Windows PC</span>
                        <span>Edge</span>
                        <span>Ahmedabad, India</span>
                        <span>1 hr ago</span>
                        <button className="logout-btn">Log Out</button>
                      </div>

                      <div className="devices-row">
                        <span>iPhone 14</span>
                        <span>Safari</span>
                        <span>Ahmedabad, India</span>
                        <span>2 min ago</span>
                        <button className="logout-btn">Log Out</button>
                      </div>

                      <div className="devices-row">
                        <span>MacBook Pro</span>
                        <span>Chrome</span>
                        <span>Mumbai, India</span>
                        <span>2 days ago</span>
                        <button className="logout-btn">Log Out</button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">

            <h2>Are you logging out?</h2>

            <p>
              You're about to log out from this device. Any unsaved changes will be
              lost, and you'll need to sign in again to access the admin panel.
            </p>

            <div className="action-buttons">
              {modalType === "confirm" ? (
                <>
                  <button
                    className="btn-cancel"
                    onClick={() => {
                      setModalType("logout");
                    }}
                  >
                    Discard Changes
                  </button>

                  <button
                    className="btn-save"
                    onClick={() => {
                      setModalType("logout");
                    }}
                  >
                    Save Changes
                  </button>
                </>
              ) : (
                <>
                  <button
                    className="btn-cancel"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>

                  <button
                    className="btn-save"
                    onClick={() => {
                      setShowModal(false);
                      setCurrentUser(null);
                      localStorage.removeItem("currentUser");
                      navigate("/", { replace: true });
                    }}
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;