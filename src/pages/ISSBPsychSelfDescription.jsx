import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiInfo,
  FiShield,
} from "react-icons/fi";

import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import "../styles/ISSBPsychSelfDescription.css";

const TEST_DURATION_SECONDS = 5 * 60;
const MAX_RESPONSE_LENGTH = 2000;

const SECTIONS = [
  {
    id: "friends",
    number: "01",
    title: "Friends' Point of View About You",
    subtitle: "How your friends see you",
    prompt:
      "How do your friends generally describe you? Write about how they see your personality, behaviour, strengths, weaknesses and the way you interact with others.",
    placeholder:
      "Write what your friends think about you...",
  },
  {
    id: "opponents",
    number: "02",
    title: "Opponents' Point of View About You",
    subtitle: "How your opponents or rivals see you",
    prompt:
      "How do your opponents or rivals generally perceive you? Describe what they might think about your personality, behaviour, strengths and weaknesses.",
    placeholder:
      "Write what your opponents or rivals think about you...",
  },
];

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}

export default function ISSBPsychSelfDescription() {
  const navigate = useNavigate();
  const { assessmentNumber } = useParams();

  const [screen, setScreen] = useState("intro");
  const [secondsLeft, setSecondsLeft] = useState(TEST_DURATION_SECONDS);
  const [responses, setResponses] = useState({
    friends: "",
    opponents: "",
  });
  const [showSubmitConfirmation, setShowSubmitConfirmation] =
    useState(false);

  const assessmentIsValid = ["1", "2", "3"].includes(assessmentNumber);

  useEffect(() => {
    if (screen !== "active") return undefined;

    if (secondsLeft <= 0) {
      setSecondsLeft(0);
      setScreen("completed");
      setShowSubmitConfirmation(false);
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setSecondsLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearTimeout(timeoutId);
  }, [screen, secondsLeft]);

  const handleResponseChange = (section, value) => {
    setResponses((previous) => ({
      ...previous,
      [section]: value,
    }));
  };

  const handleStart = () => {
    if (!assessmentIsValid) return;

    setSecondsLeft(TEST_DURATION_SECONDS);
    setScreen("active");
  };

  const handleSubmit = () => {
    setShowSubmitConfirmation(false);
    setScreen("completed");
    setSecondsLeft((previous) => Math.max(0, previous));
  };

  const handleLeave = () => {
    if (
      screen === "active" &&
      !window.confirm(
        "Are you sure you want to leave? Your current responses will be lost in this preview."
      )
    ) {
      return;
    }

    navigate(
      `/profile/issb-psych-assessment/${assessmentNumber}/instructions`
    );
  };

  const answeredSections = SECTIONS.filter(
    (section) => responses[section.id].trim().length > 0
  ).length;

  const totalCharacters =
    responses.friends.length + responses.opponents.length;

  const timerIsLow = secondsLeft <= 60;

  if (!assessmentIsValid) {
    return (
      <>
        <Navbar />
        <main className="psych-self-description-page">
          <div className="psych-sd-error">
            <h2>Invalid assessment</h2>
            <p>Please select a valid assessment.</p>
            <button
              type="button"
              onClick={() => navigate("/profile/issb-psych-tests")}
            >
              Back to assessments
            </button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="psych-self-description-page">
        <div className="psych-sd-container">
          <button
            type="button"
            className="psych-sd-back-button"
            onClick={handleLeave}
          >
            <FiArrowLeft />
            Back to assessment instructions
          </button>

          <header className="psych-sd-header">
            <div className="psych-sd-eyebrow">
              <FiFileText />
              ISSB PSYCHOLOGICAL ASSESSMENT
            </div>

            <h1>Self Description</h1>

            <p>
              Assessment {assessmentNumber} · Two sections · Five minutes
            </p>
          </header>

          {screen === "intro" && (
            <section className="psych-sd-intro-card">
              <div className="psych-sd-intro-icon">
                <FiClock />
              </div>

              <h2>Before you begin</h2>

              <p>
                You will see both Self Description sections together.
                Express your thoughts clearly and manage the available time
                between the two sections yourself.
              </p>

              <div className="psych-sd-instructions-list">
                <div>
                  <FiCheckCircle />
                  <span>
                    Both sections must be completed within one five-minute
                    time limit.
                  </span>
                </div>
                <div>
                  <FiCheckCircle />
                  <span>
                    You can move freely between the two sections while time
                    remains.
                  </span>
                </div>
                <div>
                  <FiCheckCircle />
                  <span>
                    Your responses will be submitted together.
                  </span>
                </div>
                <div>
                  <FiCheckCircle />
                  <span>
                    The test automatically finishes when the timer reaches
                    zero.
                  </span>
                </div>
              </div>

              <div className="psych-sd-duration">
                <span>Total available time</span>
                <strong>05:00 minutes</strong>
              </div>

              <button
                type="button"
                className="psych-sd-primary-button"
                onClick={handleStart}
              >
                Start Self Description
              </button>
            </section>
          )}

          {screen === "active" && (
            <>
              <section
                className={`psych-sd-timer-card ${
                  timerIsLow ? "psych-sd-timer-warning" : ""
                }`}
              >
                <div className="psych-sd-timer-label">
                  <FiClock />
                  <span>Time remaining</span>
                </div>

                <strong className="psych-sd-timer-value">
                  {formatTime(secondsLeft)}
                </strong>

                <p>
                  One shared timer for both sections. Manage your time
                  yourself.
                </p>

                <div className="psych-sd-progress-track">
                  <div
                    className="psych-sd-progress-fill"
                    style={{
                      width: `${
                        (secondsLeft / TEST_DURATION_SECONDS) * 100
                      }%`,
                    }}
                  />
                </div>
              </section>

              <div className="psych-sd-writing-heading">
                <div>
                  <h2>Your responses</h2>
                  <p>
                    Complete both sections before the time expires.
                  </p>
                </div>

                <span className="psych-sd-answer-count">
                  {answeredSections}/2 sections answered
                </span>
              </div>

              <div className="psych-sd-sections">
                {SECTIONS.map((section) => (
                  <section
                    className="psych-sd-section-card"
                    key={section.id}
                  >
                    <div className="psych-sd-section-top">
                      <span className="psych-sd-section-number">
                        {section.number}
                      </span>

                      <div>
                        <h3>{section.title}</h3>
                        <p>{section.subtitle}</p>
                      </div>
                    </div>

                    <div className="psych-sd-prompt">
                      <strong>Question</strong>
                      <p>{section.prompt}</p>
                    </div>

                    <label
                      className="psych-sd-textarea-label"
                      htmlFor={`psych-sd-${section.id}`}
                    >
                      Your response
                    </label>

                    <textarea
                      id={`psych-sd-${section.id}`}
                      className="psych-sd-textarea"
                      value={responses[section.id]}
                      onChange={(event) =>
                        handleResponseChange(
                          section.id,
                          event.target.value
                        )
                      }
                      placeholder={section.placeholder}
                      maxLength={MAX_RESPONSE_LENGTH}
                      spellCheck="true"
                    />

                    <div className="psych-sd-character-count">
                      {responses[section.id].length}/
                      {MAX_RESPONSE_LENGTH} characters
                    </div>
                  </section>
                ))}
              </div>

              <div className="psych-sd-submit-area">
                <div className="psych-sd-submit-note">
                  <FiInfo />
                  <span>
                    Both responses will be finalized together when you
                    submit.
                  </span>
                </div>

                <button
                  type="button"
                  className="psych-sd-primary-button"
                  onClick={() => setShowSubmitConfirmation(true)}
                >
                  Submit Both Sections
                </button>
              </div>
            </>
          )}

          {screen === "completed" && (
            <section className="psych-sd-completion-card">
              <div className="psych-sd-completion-icon">
                <FiCheckCircle />
              </div>

              <h2>Self Description Completed</h2>

              <p>
                Both sections have been finalized. Your responses are ready
                for submission to the assessment evaluation process.
              </p>

              <div className="psych-sd-summary-grid">
                <div>
                  <span>Sections answered</span>
                  <strong>{answeredSections}/2</strong>
                </div>
                <div>
                  <span>Total characters</span>
                  <strong>{totalCharacters}</strong>
                </div>
                <div>
                  <span>Time remaining</span>
                  <strong>{formatTime(secondsLeft)}</strong>
                </div>
              </div>

              <div className="psych-sd-preview-notice">
                <FiInfo />
                <span>
                  This is a frontend preview. Responses are currently held
                  in page memory and have not been saved to the database.
                </span>
              </div>

              <button
                type="button"
                className="psych-sd-primary-button"
                onClick={() =>
                  navigate(
                    `/profile/issb-psych-assessment/${assessmentNumber}/opi`
                  )
                }
              >
                Continue to OPI
              </button>
            </section>
          )}

          <div className="psych-sd-disclaimer">
            <FiShield />
            <p>
              This is an educational practice assessment, not an official
              ISSB evaluation, clinical assessment or prediction of
              selection.
            </p>
          </div>
        </div>
      </main>

      {showSubmitConfirmation && (
        <div
          className="psych-sd-modal-overlay"
          role="presentation"
          onClick={() => setShowSubmitConfirmation(false)}
        >
          <div
            className="psych-sd-confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="psych-sd-confirm-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="psych-sd-modal-icon">
              <FiInfo />
            </div>

            <h2 id="psych-sd-confirm-title">
              Submit both sections?
            </h2>

            <p>
              Submitting now will finalize both responses. You will not be
              able to edit them in this assessment attempt.
            </p>

            <div className="psych-sd-modal-actions">
              <button
                type="button"
                className="psych-sd-secondary-button"
                onClick={() => setShowSubmitConfirmation(false)}
              >
                Continue writing
              </button>

              <button
                type="button"
                className="psych-sd-primary-button"
                onClick={handleSubmit}
              >
                Confirm submission
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}