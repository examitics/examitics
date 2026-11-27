
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import "../styles/ISSBPsychBiodata.css";

const STORAGE_KEY = "examitics_psych_biodata_v2";

const TABLES = {
  previousAppearances: [
    "Batch / Identity No.",
    "Course",
    "Date",
    "Result",
    "Medical Result",
  ],
  education: [
    "Name of school / college attended",
    "Year",
    "Certificate / degree obtained",
    "Grade / marks / percentage",
    "Scholarship & prizes",
  ],
  socialActivities: [
    "School, college or university activity",
    "Your position",
    "Prize / distinction",
    "From year",
    "To year",
  ],
  sports: [
    "Games / sports (in order of skill)",
    "Class of team",
    "Your position in team",
    "Number of years played",
    "Prizes / championships",
  ],
  siblings: [
    "B or S / Type",
    "Age",
    "Occupation",
  ],
  civilEmployment: [
    "Arm or department",
    "Appointment and exact job",
    "Salary",
    "Duration",
    "Reason for leaving",
  ],
};

const makeRow = (columns) => columns.map(() => "");

const INITIAL_DATA = {
  height: "",
  weight: "",
  identificationMark: "",
  batchIdentity: "",
  course: "",
  date: "",
  station: "",

  fullName: "",
  fatherName: "",
  dateOfBirth: "",
  ageYears: "",
  ageMonths: "",
  ageDays: "",
  fatherOccupation: "",
  fatherDesignationRank: "",
  fatherIncome: "",
  totalFamilyIncome: "",
  fatherQualification: "",
  motherQualification: "",
  brothersSistersCount: "",
  birthOrder: "",
  brotherOccupation: "",
  religion: "",
  sect: "",
  caste: "",
  subCaste: "",
  motherTongue: "",
  maritalStatus: "",
  yearsMarried: "",
  husbandName: "",
  spouseOccupation: "",
  numberOfChildren: "",
  favouritePersonality: "",
  reasonFavouritePersonality: "",

  previousAppearances: [makeRow(TABLES.previousAppearances)],
  education: [makeRow(TABLES.education)],
  socialActivities: [makeRow(TABLES.socialActivities)],
  sports: [makeRow(TABLES.sports)],

  livedInHostel: "",
  hostelDuration: "",
  hostelAgeRange: "",
  travelledAbroad: "",
  countriesTravelDuration: "",
  preferredFriends: "",
  interestsHobbies: "",
  broughtUp: "",
  birthplace: "",
  birthplaceDistrict: "",

  militaryTrainingInstitution: "",
  militaryTrainingYear: "",
  reasonForLeavingTraining: "",
  memberOfOrganizations: "",
  organizationDuration: "",
  organizationDistinctions: "",

  fatherAgeIfAlive: "",
  fatherAgeAtDeath: "",
  motherAgeIfAlive: "",
  motherAgeAtDeath: "",
  ageAtFatherDeath: "",
  ageAtMotherDeath: "",
  fatherCauseOfDeath: "",
  motherCauseOfDeath: "",
  parentsRemarried: "",
  ageWhenParentsRemarried: "",
  broughtUpByOwnParents: "",
  whoBroughtUpCandidate: "",
  upbringingAgeRange: "",

  schoolAbsenceDueToIllness: "",
  surgicalOperations: "",
  unconsciousnessHistory: "",
  healthSymptoms: [],

  siblings: [makeRow(TABLES.siblings)],
  unemployedYears: "",
  unemployedMonths: "",
  civilEmployment: [makeRow(TABLES.civilEmployment)],

  careerIfNotSelected: "",
  reasonForCareerChoice: "",
  unforgettableIncident: "",
  declarationAccepted: false,
  signature: "",
  permanentAddress: "",
};

function normalizeRows(value, columns) {
  if (!Array.isArray(value)) return [makeRow(columns)];

  const normalized = value
    .filter((row) => Array.isArray(row))
    .map((row) =>
      columns.map((_, index) =>
        typeof row[index] === "string" ? row[index] : ""
      )
    );

  return normalized.length ? normalized : [makeRow(columns)];
}

function normalizeFormData(value) {
  const source =
    value && typeof value === "object" && !Array.isArray(value)
      ? value
      : {};

  const normalized = { ...INITIAL_DATA, ...source };

  Object.entries(TABLES).forEach(([key, columns]) => {
    normalized[key] = normalizeRows(source[key], columns);
  });

  normalized.healthSymptoms = Array.isArray(source.healthSymptoms)
    ? source.healthSymptoms.filter((item) => typeof item === "string")
    : [];

  normalized.declarationAccepted = Boolean(source.declarationAccepted);

  return normalized;
}

function Field({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder = "",
  multiline = false,
  className = "",
}) {
  return (
    <label className={`psych-bio-field ${className}`}>
      <span>{label}</span>
      {multiline ? (
        <textarea
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(event) => onChange(name, event.target.value)}
          rows={3}
        />
      ) : (
        <input
          type={type}
          value={value ?? ""}
          placeholder={placeholder}
          onChange={(event) => onChange(name, event.target.value)}
        />
      )}
    </label>
  );
}

function SelectField({ label, name, value, onChange, options }) {
  return (
    <label className="psych-bio-field">
      <span>{label}</span>
      <select
        value={value ?? ""}
        onChange={(event) => onChange(name, event.target.value)}
      >
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function Section({ number, title, children, className = "" }) {
  return (
    <section className={`psych-bio-section ${className}`}>
      <div className="psych-bio-section-heading">
        <span className="psych-bio-section-number">{number}.</span>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  );
}

function RepeatableTable({
  title,
  fieldName,
  columns,
  rows,
  onCellChange,
  onAddRow,
  onRemoveRow,
}) {
  const safeRows = Array.isArray(rows) ? rows : [];

  return (
    <div className="psych-bio-table-block">
      {title && <h3>{title}</h3>}
      <div className="psych-bio-table-scroll">
        <table className="psych-bio-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column}>{column}</th>
              ))}
              <th className="psych-bio-action-column">Action</th>
            </tr>
          </thead>
          <tbody>
            {safeRows.map((row, rowIndex) => (
              <tr key={`${fieldName}-${rowIndex}`}>
                {columns.map((column, columnIndex) => (
                  <td key={`${fieldName}-${rowIndex}-${columnIndex}`}>
                    <textarea
                      aria-label={`${column}, row ${rowIndex + 1}`}
                      value={
                        Array.isArray(row) && typeof row[columnIndex] === "string"
                          ? row[columnIndex]
                          : ""
                      }
                      onChange={(event) =>
                        onCellChange(
                          fieldName,
                          rowIndex,
                          columnIndex,
                          event.target.value
                        )
                      }
                      rows={2}
                    />
                  </td>
                ))}
                <td className="psych-bio-row-actions">
                  <button
                    type="button"
                    className="psych-bio-remove-row"
                    onClick={() => onRemoveRow(fieldName, rowIndex)}
                    disabled={safeRows.length <= 1}
                    aria-label={`Remove row ${rowIndex + 1}`}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        type="button"
        className="psych-bio-add-row"
        onClick={() => onAddRow(fieldName)}
      >
        + Add row
      </button>
    </div>
  );
}

const SYMPTOMS = [
  "Breathlessness",
  "Muscular pains",
  "Sensitive skin",
  "Frequent headache",
  "Muscular trembling",
  "Tiredness",
  "Sleeplessness",
  "Palpitation",
  "Nausea / vomiting while travelling",
];

export default function ISSBPsychBiodata() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(() => normalizeFormData(INITIAL_DATA));
  const [saveMessage, setSaveMessage] = useState("");
  const [lastSaved, setLastSaved] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setFormData(normalizeFormData(JSON.parse(stored)));
      }
    } catch (error) {
      console.error("Unable to load saved biodata draft:", error);
      setFormData(normalizeFormData(INITIAL_DATA));
    }
  }, []);

  const completion = useMemo(() => {
    const requiredFields = [
      "fullName",
      "fatherName",
      "dateOfBirth",
      "religion",
      "motherTongue",
      "permanentAddress",
    ];
    const completed = requiredFields.filter(
      (key) => String(formData[key] || "").trim().length > 0
    ).length;
    return Math.round((completed / requiredFields.length) * 100);
  }, [formData]);

  const updateField = (name, value) => {
    setFormData((current) => ({ ...current, [name]: value }));
    setSaveMessage("");
  };

  const updateCell = (fieldName, rowIndex, columnIndex, value) => {
    setFormData((current) => {
      const columns = TABLES[fieldName];
      const safeRows = normalizeRows(current[fieldName], columns);
      const nextRows = safeRows.map((row) => [...row]);
      nextRows[rowIndex][columnIndex] = value;
      return { ...current, [fieldName]: nextRows };
    });
    setSaveMessage("");
  };

  const addRow = (fieldName) => {
    setFormData((current) => ({
      ...current,
      [fieldName]: [
        ...normalizeRows(current[fieldName], TABLES[fieldName]),
        makeRow(TABLES[fieldName]),
      ],
    }));
  };

  const removeRow = (fieldName, rowIndex) => {
    setFormData((current) => {
      const safeRows = normalizeRows(current[fieldName], TABLES[fieldName]);
      const nextRows = safeRows.filter((_, index) => index !== rowIndex);
      return {
        ...current,
        [fieldName]: nextRows.length ? nextRows : [makeRow(TABLES[fieldName])],
      };
    });
  };

  const toggleSymptom = (symptom) => {
    setFormData((current) => {
      const selected = Array.isArray(current.healthSymptoms)
        ? current.healthSymptoms
        : [];
      return {
        ...current,
        healthSymptoms: selected.includes(symptom)
          ? selected.filter((item) => item !== symptom)
          : [...selected, symptom],
      };
    });
  };

  const saveDraft = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizeFormData(formData)));
      const time = new Date().toLocaleString();
      setLastSaved(time);
      setSaveMessage("Your biodata draft has been saved on this device.");
    } catch (error) {
      console.error("Unable to save biodata draft:", error);
      setSaveMessage("Could not save this draft. Check your browser storage.");
    }
  };

  const clearDraft = () => {
    const confirmed = window.confirm(
      "Clear the biodata draft saved in this browser? This cannot be undone."
    );
    if (!confirmed) return;

    localStorage.removeItem(STORAGE_KEY);
    setFormData(normalizeFormData(INITIAL_DATA));
    setLastSaved("");
    setSaveMessage("The local draft has been cleared.");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    saveDraft();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderField = (label, name, options = {}) => (
    <Field
      key={name}
      label={label}
      name={name}
      value={formData[name]}
      onChange={updateField}
      {...options}
    />
  );

  const renderSelect = (label, name, options) => (
    <SelectField
      key={name}
      label={label}
      name={name}
      value={formData[name]}
      onChange={updateField}
      options={options}
    />
  );

  const renderTable = (fieldName, title) => (
    <RepeatableTable
      key={fieldName}
      title={title}
      fieldName={fieldName}
      columns={TABLES[fieldName]}
      rows={formData[fieldName]}
      onCellChange={updateCell}
      onAddRow={addRow}
      onRemoveRow={removeRow}
    />
  );

  return (
    <>
      <Navbar />
      <main className="psych-bio-page">
        <div className="psych-bio-toolbar">
          <button
            type="button"
            className="psych-bio-back"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>
          <div className="psych-bio-toolbar-actions">
            <button type="button" className="psych-bio-clear" onClick={clearDraft}>
              Clear draft
            </button>
            <button type="button" className="psych-bio-save" onClick={saveDraft}>
              Save draft
            </button>
          </div>
        </div>

        <div className="psych-bio-progress">
          <div>
            <strong>Basic information completion</strong>
            <span>{completion}%</span>
          </div>
          <div className="psych-bio-progress-track">
            <span style={{ width: `${completion}%` }} />
          </div>
        </div>

        {saveMessage && (
          <div className="psych-bio-message" role="status">
            {saveMessage}
            {lastSaved && <small> Last saved: {lastSaved}</small>}
          </div>
        )}

        <form className="psych-bio-paper" onSubmit={handleSubmit}>
          <header className="psych-bio-document-header">
            <p className="psych-bio-document-kicker">EXAMITICS · ISSB PSYCHOLOGICAL ASSESSMENT</p>
            <h1>BIO DATA SHEET</h1>
            <p>Complete the information carefully and accurately.</p>
          </header>

          <div className="psych-bio-top-grid">
            {renderField("Height", "height")}
            {renderField("Batch / Identity", "batchIdentity")}
            {renderField("Weight", "weight")}
            {renderField("Course", "course")}
            {renderField("Identification mark", "identificationMark")}
            {renderField("Date", "date", { type: "date" })}
            {renderField("Station", "station")}
          </div>

          <Section number="1" title="Personal and Family Information">
            <div className="psych-bio-grid">
              {renderField("Name in full (capital letters)", "fullName", {
                className: "psych-bio-span-2",
              })}
              {renderField("Father’s name (capital letters)", "fatherName", {
                className: "psych-bio-span-2",
              })}
              {renderField("Date of birth", "dateOfBirth", { type: "date" })}
              {renderField("Age — years", "ageYears", { type: "number" })}
              {renderField("Age — months", "ageMonths", { type: "number" })}
              {renderField("Age — days", "ageDays", { type: "number" })}
              {renderField("Father’s occupation", "fatherOccupation")}
              {renderField("Exact designation / rank", "fatherDesignationRank")}
              {renderField("Father’s income", "fatherIncome")}
              {renderField("Total family income", "totalFamilyIncome")}
              {renderField("Father’s qualification", "fatherQualification")}
              {renderField("Mother’s qualification", "motherQualification")}
              {renderField("Number of brothers and sisters (including deceased)", "brothersSistersCount", {
                type: "number",
              })}
              {renderField("Your position in order", "birthOrder")}
              {renderField("Brother’s occupation", "brotherOccupation", {
                className: "psych-bio-span-2",
              })}
              {renderField("Religion", "religion")}
              {renderField("Sect", "sect")}
              {renderField("Caste", "caste")}
              {renderField("Sub-caste", "subCaste")}
              {renderField("Mother tongue", "motherTongue")}
              {renderSelect("Marital status", "maritalStatus", ["Single", "Married", "Other"])}
              {renderField("If married, years of married life", "yearsMarried", {
                type: "number",
              })}
              {renderField("Name of husband (where applicable)", "husbandName")}
              {renderField("Occupation of wife / husband", "spouseOccupation")}
              {renderField("Number of children", "numberOfChildren", { type: "number" })}
              {renderField("Your favourite personality", "favouritePersonality")}
              {renderField("Why is this personality your favourite?", "reasonFavouritePersonality", {
                multiline: true,
                className: "psych-bio-span-2",
              })}
            </div>
          </Section>

          <Section number="2" title="Previous Appearances at GHQ / ISSB">
            <p className="psych-bio-instruction">
              Provide particulars of all previous appearances. The supplied form
              notes that concealing correct information may lead to disqualification.
            </p>
            {renderTable("previousAppearances", "Previous appearances")}
          </Section>

          <Section number="3" title="Education">
            {renderTable("education", "Schools, colleges and qualifications")}
          </Section>

          <Section number="4" title="Social Activities">
            <p className="psych-bio-instruction">
              Include activities such as literary societies, debating, drama,
              magazines and other school, college or university activities.
            </p>
            {renderTable("socialActivities", "Social activities")}
          </Section>

          <Section number="5" title="Games and Sports">
            {renderTable("sports", "Games and sports")}
          </Section>

          <Section number="6" title="Personal Background">
            <div className="psych-bio-grid">
              {renderSelect("Did you ever live in a hostel?", "livedInHostel", ["Yes", "No"])}
              {renderField("If yes, how long?", "hostelDuration")}
              {renderField("Between what ages?", "hostelAgeRange")}
              {renderSelect("Have you travelled abroad?", "travelledAbroad", ["Yes", "No"])}
              {renderField("Country and duration of stay", "countriesTravelDuration", {
                className: "psych-bio-span-2",
              })}
              {renderField("What type of friends do you like to have?", "preferredFriends", {
                multiline: true,
                className: "psych-bio-span-2",
              })}
              {renderField("Interests / hobbies", "interestsHobbies", {
                multiline: true,
                className: "psych-bio-span-2",
              })}
              {renderField("Where were you brought up — village or town?", "broughtUp")}
              {renderField("Place of birth", "birthplace")}
              {renderField("District", "birthplaceDistrict")}
            </div>
          </Section>

          <Section number="7" title="Military Training Institution">
            <div className="psych-bio-grid">
              {renderField("Have you been in any military training institution?", "militaryTrainingInstitution", {
                className: "psych-bio-span-2",
              })}
              {renderField("Year", "militaryTrainingYear")}
              {renderField("Reason for leaving", "reasonForLeavingTraining", {
                multiline: true,
                className: "psych-bio-span-2",
              })}
            </div>
          </Section>

          <Section number="8" title="NCC, Janbaz, Flying Club or Scouting">
            <div className="psych-bio-grid">
              {renderField("Were you a member? If yes, specify organisation(s)", "memberOfOrganizations", {
                multiline: true,
                className: "psych-bio-span-2",
              })}
              {renderField("How long?", "organizationDuration")}
              {renderField("Any distinction?", "organizationDistinctions")}
            </div>
          </Section>

          <Section number="9" title="Parents’ Particulars">
            <div className="psych-bio-grid">
              {renderField("Father’s age if alive", "fatherAgeIfAlive", { type: "number" })}
              {renderField("Father’s age at death", "fatherAgeAtDeath", { type: "number" })}
              {renderField("Mother’s age if alive", "motherAgeIfAlive", { type: "number" })}
              {renderField("Mother’s age at death", "motherAgeAtDeath", { type: "number" })}
              {renderField("Your age at father’s death", "ageAtFatherDeath")}
              {renderField("Your age at mother’s death", "ageAtMotherDeath")}
              {renderField("Cause of father’s death", "fatherCauseOfDeath")}
              {renderField("Cause of mother’s death", "motherCauseOfDeath")}
              {renderField("Did your father / mother remarry?", "parentsRemarried", {
                className: "psych-bio-span-2",
              })}
              {renderField("Your age when father / mother remarried", "ageWhenParentsRemarried")}
              {renderSelect("Were you brought up by your own parents?", "broughtUpByOwnParents", ["Yes", "No"])}
              {renderField("If not, who brought you up?", "whoBroughtUpCandidate")}
              {renderField("Between what ages?", "upbringingAgeRange")}
            </div>
          </Section>

          <Section number="10" title="Health and Medical History">
            <div className="psych-bio-grid">
              {renderField(
                "How much were you absent from school due to illness? Count periods exceeding two weeks.",
                "schoolAbsenceDueToIllness",
                { multiline: true, className: "psych-bio-span-2" }
              )}
              {renderField("What surgical operations have you undergone?", "surgicalOperations", {
                multiline: true,
                className: "psych-bio-span-2",
              })}
              {renderField(
                "Were you ever knocked unconscious by a fall or accident? For how long?",
                "unconsciousnessHistory",
                { multiline: true, className: "psych-bio-span-2" }
              )}
            </div>
            <div className="psych-bio-symptoms">
              <h3>Have you ever suffered from any of the following?</h3>
              <p>Select all that apply.</p>
              <div className="psych-bio-symptom-grid">
                {SYMPTOMS.map((symptom) => (
                  <label key={symptom}>
                    <input
                      type="checkbox"
                      checked={formData.healthSymptoms.includes(symptom)}
                      onChange={() => toggleSymptom(symptom)}
                    />
                    <span>{symptom}</span>
                  </label>
                ))}
              </div>
            </div>
          </Section>

          <Section number="11" title="Brothers and Sisters">
            <p className="psych-bio-instruction">
              List brothers and sisters, including yourself, from oldest to
              youngest, including deceased and step-siblings. Use B for brother,
              S for sister, X for yourself, S/B for step-brother and S/S for
              step-sister. Do not include cousins.
            </p>
            {renderTable("siblings", "Family members")}
          </Section>

          <Section number="12" title="Unemployment and Civil Employment">
            <div className="psych-bio-grid">
              {renderField("If unemployed — years", "unemployedYears", { type: "number" })}
              {renderField("If unemployed — months", "unemployedMonths", { type: "number" })}
            </div>
            <p className="psych-bio-instruction">
              Give particulars of all civil jobs you have held.
            </p>
            {renderTable("civilEmployment", "Civil employment history")}
          </Section>

          <div className="psych-bio-omitted-note">
            The original form’s Section 13, “Services in Armed Forces”, is
            intentionally not included in this digital form.
          </div>

          <Section number="14" title="Career Plan if Not Selected">
            <div className="psych-bio-grid">
              {renderField("What career do you intend to adopt if not selected?", "careerIfNotSelected", {
                multiline: true,
                className: "psych-bio-span-2",
              })}
              {renderField("Why?", "reasonForCareerChoice", {
                multiline: true,
                className: "psych-bio-span-2",
              })}
            </div>
          </Section>

          <Section number="15" title="Most Unforgettable Incident">
            {renderField(
              "Briefly describe the most unforgettable incident of your life.",
              "unforgettableIncident",
              { multiline: true, className: "psych-bio-full-width" }
            )}
          </Section>

          <Section number="16" title="Declaration">
            <p className="psych-bio-declaration">
              The information given above is correct to the best of my knowledge
              and belief.
            </p>
            <label className="psych-bio-declaration-check">
              <input
                type="checkbox"
                checked={formData.declarationAccepted}
                onChange={(event) =>
                  updateField("declarationAccepted", event.target.checked)
                }
              />
              <span>I confirm that the information I have provided is accurate.</span>
            </label>
            <div className="psych-bio-grid psych-bio-declaration-fields">
              {renderField("Signature (type full name)", "signature")}
              {renderField("Permanent address", "permanentAddress", {
                multiline: true,
                className: "psych-bio-span-2",
              })}
            </div>
          </Section>

          <div className="psych-bio-form-footer">
            <p>
              This is a local frontend draft. It is not submitted to EXAMITICS
              or stored on a server.
            </p>
            <div className="psych-bio-toolbar-actions">
              <button type="button" className="psych-bio-clear" onClick={clearDraft}>
                Clear form
              </button>
              <button type="submit" className="psych-bio-save">
                Save biodata draft
              </button>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}
