
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiFileText,
  FiInfo,
  FiSave,
  FiUser,
} from "react-icons/fi";

import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import { useAuth } from "../context/AuthContext";

import "../styles/ISSBPsychBiodata.css";

const STORAGE_KEY = "examitics_psych_biodata_preview";

const INITIAL_DATA = {
  fullName: "",
  fatherName: "",
  dateOfBirth: "",
  gender: "",
  nationality: "Pakistani",
  religion: "",
  maritalStatus: "",
  cnic: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  province: "",
  education: "",
  institution: "",
  qualificationYear: "",
  occupation: "",
  hobbies: "",
  achievements: "",
  familyBackground: "",
  strengths: "",
  areasToImprove: "",
  futureGoals: "",
};

const SECTIONS = [
  { id: "personal", label: "Personal Information" },
  { id: "contact", label: "Contact Details" },
  { id: "education", label: "Education & Occupation" },
  { id: "background", label: "Personal Background" },
];

function ISSBPsychBiodata() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const [formData, setFormData] = useState(INITIAL_DATA);
  const [activeSection, setActiveSection] = useState("personal");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let storedData = {};

    try {
      storedData = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
      );
    } catch {
      storedData = {};
    }

    setFormData({
      ...INITIAL_DATA,
      ...storedData,
      fullName:
        storedData.fullName ||
        profile?.full_name ||
        user?.user_metadata?.full_name ||
        "",
      email:
        storedData.email ||
        user?.email ||
        "",
    });
  }, [profile, user]);

  const updateField = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSaved(false);
  };

  const savePreview = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(formData)
      );

      setSaved(true);
    } catch (error) {
      console.error("Unable to save biodata preview:", error);
      window.alert("Unable to save this preview in your browser.");
    }
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);

    document
      .getElementById(sectionId)
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  const handleContinue = () => {
    savePreview();

    navigate("/profile/issb-psych-tests");
  };

  const completedFields = Object.values(formData).filter(
    (value) => String(value).trim().length > 0
  ).length;

  const totalFields = Object.keys(INITIAL_DATA).length;

  const completion = Math.round(
    (completedFields / totalFields) * 100
  );

  return (
    <>
      <Navbar />

      <main className="psych-biodata-page">
        <div className="psych-biodata-container">
          <button
            className="psych-biodata-back"
            type="button"
            onClick={() => navigate("/profile/issb-psych-tests")}
          >
            <FiArrowLeft />
            Back to Assessments
          </button>

          <header className="psych-biodata-header">
            <span className="psych-biodata-eyebrow">
              ISSB PSYCHOLOGICAL ASSESSMENTS
            </span>

            <h1>Candidate Biodata</h1>

            <p>
              Complete your personal information before beginning
              your psychological assessment. Your biodata is shared
              across all three assessment sets.
            </p>
          </header>

          <div className="psych-biodata-notice">
            <FiInfo />

            <p>
              <strong>Shared profile:</strong> You can update your
              biodata for future assessments. Once an assessment
              starts, its biodata snapshot will remain unchanged.
            </p>
          </div>

          <div className="psych-biodata-layout">
            <aside className="psych-biodata-sidebar">
              <div className="psych-biodata-progress-card">
                <div className="psych-biodata-progress-heading">
                  <span>Profile completion</span>
                  <strong>{completion}%</strong>
                </div>

                <div className="psych-biodata-progress-track">
                  <div
                    className="psych-biodata-progress-fill"
                    style={{ width: `${completion}%` }}
                  />
                </div>

                <small>
                  {completedFields} of {totalFields} fields filled
                </small>
              </div>

              <nav className="psych-biodata-navigation">
                <span>FORM SECTIONS</span>

                {SECTIONS.map((section, index) => (
                  <button
                    type="button"
                    key={section.id}
                    className={
                      activeSection === section.id
                        ? "active"
                        : ""
                    }
                    onClick={() => scrollToSection(section.id)}
                  >
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {section.label}
                  </button>
                ))}
              </nav>
            </aside>

            <form
              className="psych-biodata-form"
              onSubmit={(event) => {
                event.preventDefault();
                savePreview();
              }}
            >
              <section
                id="personal"
                className="psych-biodata-section"
              >
                <div className="psych-biodata-section-heading">
                  <div className="psych-biodata-section-icon">
                    <FiUser />
                  </div>

                  <div>
                    <h2>Personal Information</h2>
                    <p>
                      Basic identification and personal details.
                    </p>
                  </div>
                </div>

                <div className="psych-biodata-fields">
                  <Field
                    label="Full Name"
                    name="fullName"
                    value={formData.fullName}
                    onChange={updateField}
                    placeholder="Enter your full name"
                    required
                  />

                  <Field
                    label="Father's Name"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={updateField}
                    placeholder="Enter father's name"
                  />

                  <Field
                    label="Date of Birth"
                    name="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={updateField}
                  />

                  <SelectField
                    label="Gender"
                    name="gender"
                    value={formData.gender}
                    onChange={updateField}
                    options={["Male", "Female"]}
                  />

                  <Field
                    label="Nationality"
                    name="nationality"
                    value={formData.nationality}
                    onChange={updateField}
                  />

                  <Field
                    label="Religion"
                    name="religion"
                    value={formData.religion}
                    onChange={updateField}
                    placeholder="Enter religion"
                  />

                  <SelectField
                    label="Marital Status"
                    name="maritalStatus"
                    value={formData.maritalStatus}
                    onChange={updateField}
                    options={[
                      "Single",
                      "Married",
                      "Other",
                    ]}
                  />

                  <Field
                    label="CNIC / B-Form Number"
                    name="cnic"
                    value={formData.cnic}
                    onChange={updateField}
                    placeholder="Enter identification number"
                  />
                </div>
              </section>

              <section
                id="contact"
                className="psych-biodata-section"
              >
                <div className="psych-biodata-section-heading">
                  <div className="psych-biodata-section-icon">
                    <FiFileText />
                  </div>

                  <div>
                    <h2>Contact Details</h2>
                    <p>
                      Your current contact information and residence.
                    </p>
                  </div>
                </div>

                <div className="psych-biodata-fields">
                  <Field
                    label="Mobile Number"
                    name="phone"
                    value={formData.phone}
                    onChange={updateField}
                    placeholder="03XXXXXXXXX"
                  />

                  <Field
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={updateField}
                    placeholder="Your email"
                  />

                  <Field
                    label="City"
                    name="city"
                    value={formData.city}
                    onChange={updateField}
                  />

                  <Field
                    label="Province / Region"
                    name="province"
                    value={formData.province}
                    onChange={updateField}
                  />

                  <Field
                    label="Residential Address"
                    name="address"
                    value={formData.address}
                    onChange={updateField}
                    fullWidth
                    placeholder="Enter your current residential address"
                  />
                </div>
              </section>

              <section
                id="education"
                className="psych-biodata-section"
              >
                <div className="psych-biodata-section-heading">
                  <div className="psych-biodata-section-icon">
                    <FiFileText />
                  </div>

                  <div>
                    <h2>Education & Occupation</h2>
                    <p>
                      Your academic and professional background.
                    </p>
                  </div>
                </div>

                <div className="psych-biodata-fields">
                  <Field
                    label="Highest Qualification"
                    name="education"
                    value={formData.education}
                    onChange={updateField}
                    placeholder="e.g. FSc, A-Levels, BS"
                  />

                  <Field
                    label="Institution"
                    name="institution"
                    value={formData.institution}
                    onChange={updateField}
                  />

                  <Field
                    label="Qualification Year"
                    name="qualificationYear"
                    type="number"
                    value={formData.qualificationYear}
                    onChange={updateField}
                    placeholder="e.g. 2025"
                  />

                  <Field
                    label="Current Occupation"
                    name="occupation"
                    value={formData.occupation}
                    onChange={updateField}
                    placeholder="Student, employed, etc."
                  />
                </div>
              </section>

              <section
                id="background"
                className="psych-biodata-section"
              >
                <div className="psych-biodata-section-heading">
                  <div className="psych-biodata-section-icon">
                    <FiFileText />
                  </div>

                  <div>
                    <h2>Personal Background</h2>
                    <p>
                      Optional information to help organize your
                      personal reflection.
                    </p>
                  </div>
                </div>

                <div className="psych-biodata-fields">
                  <TextAreaField
                    label="Hobbies and Interests"
                    name="hobbies"
                    value={formData.hobbies}
                    onChange={updateField}
                  />

                  <TextAreaField
                    label="Achievements"
                    name="achievements"
                    value={formData.achievements}
                    onChange={updateField}
                  />

                  <TextAreaField
                    label="Family Background"
                    name="familyBackground"
                    value={formData.familyBackground}
                    onChange={updateField}
                  />

                  <TextAreaField
                    label="Personal Strengths"
                    name="strengths"
                    value={formData.strengths}
                    onChange={updateField}
                  />

                  <TextAreaField
                    label="Areas You Want to Improve"
                    name="areasToImprove"
                    value={formData.areasToImprove}
                    onChange={updateField}
                  />

                  <TextAreaField
                    label="Future Goals"
                    name="futureGoals"
                    value={formData.futureGoals}
                    onChange={updateField}
                  />
                </div>
              </section>

              <div className="psych-biodata-form-footer">
                <div className="psych-biodata-save-status">
                  {saved && (
                    <>
                      <FiCheckCircle />
                      Preview saved in this browser
                    </>
                  )}
                </div>

                <div className="psych-biodata-actions">
                  <button
                    type="button"
                    className="psych-biodata-save"
                    onClick={savePreview}
                  >
                    <FiSave />
                    Save Preview
                  </button>

                  <button
                    type="button"
                    className="psych-biodata-continue"
                    onClick={handleContinue}
                  >
                    Continue
                    <FiArrowRight />
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  fullWidth = false,
}) {
  return (
    <label
      className={`psych-biodata-field ${
        fullWidth ? "psych-field-full" : ""
      }`}
    >
      <span>
        {label}
        {required && <b>*</b>}
      </span>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder || `Enter ${label.toLowerCase()}`}
        required={required}
      />
    </label>
  );
}

function SelectField({
  label,
  name,
  value,
  onChange,
  options,
}) {
  return (
    <label className="psych-biodata-field">
      <span>{label}</span>

      <select
        name={name}
        value={value}
        onChange={onChange}
      >
        <option value="">Select {label}</option>

        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextAreaField({
  label,
  name,
  value,
  onChange,
}) {
  return (
    <label className="psych-biodata-field psych-field-full">
      <span>{label}</span>

      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows={3}
        placeholder={`Write about ${label.toLowerCase()}...`}
      />
    </label>
  );
}

export default ISSBPsychBiodata;
