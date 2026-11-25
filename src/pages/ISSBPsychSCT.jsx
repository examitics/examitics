
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiInfo,
  FiLock,
  FiShield,
  FiSend,
} from "react-icons/fi";

import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import "../styles/ISSBPsychSCT.css";

// DEVELOPMENT PREVIEW SETTINGS ONLY.
// Production timing and prompts will come from published Supabase versions.
const SECTION_DURATION_SECONDS = 6 * 60;

const ENGLISH_SENTENCES = [
  "I feel confident when...",
  "My greatest strength is...",
  "When I face a difficulty...",
  "I believe success comes from...",
  "My family expects me to...",
  "When someone criticizes me...",
  "I feel disappointed when...",
  "A good leader should...",
  "My biggest responsibility is...",
  "When I make a mistake...",
  "I respect people who...",
  "My greatest ambition is...",
  "When I am under pressure...",
  "I feel happy when...",
  "The most important thing in life is...",
  "When my plans fail...",
  "I want to improve my...",
  "My friends think I am...",
  "I become worried when...",
  "For me, discipline means...",
  "When I see someone in trouble...",
  "I feel proud of myself when...",
  "The quality I admire most is...",
  "In difficult situations, I...",
  "My future depends on...",
  "I would like to become...",
];

const URDU_SENTENCES = [
  "مجھے اعتماد محسوس ہوتا ہے جب...",
  "میری سب سے بڑی خوبی...",
  "جب مجھے کسی مشکل کا سامنا ہوتا ہے تو...",
  "میرے خیال میں کامیابی...",
  "میرے خاندان کو مجھ سے...",
  "جب کوئی مجھ پر تنقید کرتا ہے تو...",
  "مجھے مایوسی ہوتی ہے جب...",
  "ایک اچھے رہنما کو...",
  "میری سب سے بڑی ذمہ داری...",
  "جب مجھ سے کوئی غلطی ہو جاتی ہے تو...",
  "میں ان لوگوں کی عزت کرتا ہوں جو...",
  "میری سب سے بڑی خواہش...",
  "جب میں دباؤ میں ہوتا ہوں تو...",
  "مجھے خوشی ہوتی ہے جب...",
  "زندگی میں سب سے اہم چیز...",
  "جب میرے منصوبے ناکام ہوتے ہیں تو...",
  "میں اپنی شخصیت میں بہتری لانا چاہتا ہوں...",
  "میرے دوست مجھے...",
  "مجھے پریشانی ہوتی ہے جب...",
  "میرے نزدیک نظم و ضبط...",
  "جب میں کسی کو مشکل میں دیکھتا ہوں تو...",
  "مجھے اپنے آپ پر فخر ہوتا ہے جب...",
  "مجھے سب سے زیادہ پسند آنے والی خوبی...",
  "مشکل حالات میں میں...",
  "میرا مستقبل...",
  "میں بڑا ہو کر / مستقبل میں...",
];

function formatTime(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds);
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}

function ISSBPsychSCT() {
  const navigate = useNavigate();
  const { assessmentNumber } = useParams();

  const parsedAssessmentNumber = Number(assessmentNumber);
  const validAssessment = [1, 2, 3].includes(parsedAssessmentNumber);

  const [screen, setScreen] = useState("intro");
  const [secondsLeft, setSecondsLeft] = useState(SECTION_DURATION_SECONDS);
  const [responses, setResponses] = useState({
    english: {},
    urdu: {},
  });
  const [showSubmitConfirmation, setShowSubmitConfirmation] = useState(false);

  const responsesRef = useRef({
    english: {},
    urdu: {},
  });

  const activeLanguage =
    screen === "english" ? "english" : screen === "urdu" ? "urdu" : null;

  const activeSentences =
    activeLanguage === "english"
      ? ENGLISH_SENTENCES
      : activeLanguage === "urdu"
        ? URDU_SENTENCES
        : [];

  const activeResponses = activeLanguage
    ? responses[activeLanguage]
    : {};

  const answeredCount = activeLanguage
    ? Object.values(activeResponses).filter(
        (value) => typeof value === "string" && value.trim().length > 0
      ).length
    : 0;

  const totalAnswered =
    Object.values(responses.english).filter(
      (value) => typeof value === "string" && value.trim().length > 0
    ).length +
    Object.values(responses.urdu).filter(
      (value) => typeof value === "string" && value.trim().length > 0
    ).length;

  const englishAnswered = Object.values(responses.english).filter(
    (value) => typeof value === "string" && value.trim().length > 0
  ).length;

  const urduAnswered = Object.values(responses.urdu).filter(
    (value) => typeof value === "string" && value.trim().length > 0
  ).length;

  // Each section has its own independent six-minute timer.
  // This local timer is only for preview; production timing must be server-controlled.
  useEffect(() => {
    if (screen !== "english" && screen !== "urdu") return undefined;

    if (secondsLeft <= 0) {
      setShowSubmitConfirmation(false);
      setScreen(screen === "english" ? "englishSubmitted" : "completed");
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setSecondsLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [screen, secondsLeft]);

  function updateResponse(language, index, value) {
    const updatedLanguageResponses = {
      ...responsesRef.current[language],
      [index]: value,
    };

    const updatedResponses = {
      ...responsesRef.current,
      [language]: updatedLanguageResponses,
    };

    responsesRef.current = updatedResponses;
    setResponses(updatedResponses);
  }

  function startEnglish() {
    setSecondsLeft(SECTION_DURATION_SECONDS);
    setShowSubmitConfirmation(false);
    setScreen("english");
  }

  function startUrdu() {
    setSecondsLeft(SECTION_DURATION_SECONDS);
    setShowSubmitConfirmation(false);
    setScreen("urdu");
  }

  function submitCurrentSection() {
    if (screen === "english") {
      setScreen("englishSubmitted");
    } else if (screen === "urdu") {
      setScreen("completed");
    }

    setShowSubmitConfirmation(false);
  }

  function handleLeave() {
    const isActive = screen === "english" || screen === "urdu";

    if (
      isActive &&
      !window.confirm(
        "Leaving this preview will end the current section. Your responses are not saved to your account. Do you want to leave?"
      )
    ) {
      return;
    }

    navigate(
      `/profile/issb-psych-assessment/${parsedAssessmentNumber}/instructions`
    );
  }

  if (!validAssessment) {
    return (
      <>
        <Navbar />
        <main className="psych-sct-page">
          <div className="psych-sct-error">
            <FiInfo />
            <h2>Assessment not found</h2>
            <p>Please return to the assessment page and select a valid assessment.</p>
            <button
              type="button"
              onClick={() => navigate("/profile/issb-psych-tests")}
            >
              Back to Assessments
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

      <main className="psych-sct-page">
        <div className="psych-sct-container">
          <div className="psych-sct-topbar">
            <button
              type="button"
              className="psych-sct-back"
              onClick={handleLeave}
            >
              <FiArrowLeft />
              Assessment Instructions
            </button>

            <span className="psych-sct-assessment-label">
              Assessment {parsedAssessmentNumber}
            </span>
          </div>

          {screen === "intro" && (
            <section className="psych-sct-intro">
              <div className="psych-sct-intro-icon">
                <FiClock />
              </div>

              <span className="psych-sct-eyebrow">
                Digital Psychological Test
              </span>

              <h1>Sentence Completion Test</h1>

              <p>
                Complete the English and Urdu sentence sets. Each language
                has 26 incomplete sentences and a separate six-minute time
                limit.
              </p>

              <div className="psych-sct-language-cards">
                <article>
                  <span className="psych-sct-language-tag">SECTION 1</span>
                  <h2>English</h2>
                  <strong>26 sentences</strong>
                  <span>06:00 minutes</span>
                </article>

                <article>
                  <span className="psych-sct-language-tag">SECTION 2</span>
                  <h2>اردو</h2>
                  <strong>26 جملے</strong>
                  <span>06:00 منٹ</span>
                </article>
              </div>

              <div className="psych-sct-instructions">
                <h3>Instructions</h3>
                <ul>
                  <li>
                    All 26 sentences in a section will appear on one page.
                  </li>
                  <li>
                    You may complete the sentences in any order.
                  </li>
                  <li>
                    You can move between sentence fields while time remains.
                  </li>
                  <li>
                    English must be submitted before the Urdu section begins.
                  </li>
                  <li>
                    Each section has its own six-minute countdown.
                  </li>
                  <li>
                    When time expires, the section is designed to submit
                    automatically.
                  </li>
                </ul>
              </div>

              <div className="psych-sct-preview-warning">
                <FiInfo />
                <p>
                  Development preview: these are sample prompts, and responses
                  are not saved to your EXAMITICS account.
                </p>
              </div>

              <button
                type="button"
                className="psych-sct-primary-button psych-sct-full-button"
                onClick={startEnglish}
              >
                Start English Section
                <FiArrowRight />
              </button>
            </section>
          )}

          {(screen === "english" || screen === "urdu") && (
            <section className="psych-sct-test-card">
              <div className="psych-sct-test-header">
                <div>
                  <span className="psych-sct-eyebrow">
                    {screen === "english" ? "SECTION 1 OF 2" : "SECTION 2 OF 2"}
                  </span>
                  <h1>
                    {screen === "english"
                      ? "English Sentence Completion"
                      : "اردو جملے مکمل کریں"}
                  </h1>
                  <p>
                    {screen === "english"
                      ? "Complete the sentences in any order."
                      : "تمام جملے اپنی مرضی کی ترتیب سے مکمل کریں۔"}
                  </p>
                </div>

                <div
                  className={`psych-sct-timer ${
                    secondsLeft <= 60 ? "is-warning" : ""
                  }`}
                  aria-live="off"
                >
                  <FiClock />
                  <span>{formatTime(secondsLeft)}</span>
                </div>
              </div>

              <div className="psych-sct-progress-row">
                <span>
                  {answeredCount} of 26 answered
                </span>
                <span>{26 - answeredCount} remaining</span>
              </div>

              <div className="psych-sct-progress-track">
                <div
                  className="psych-sct-progress-fill"
                  style={{ width: `${(answeredCount / 26) * 100}%` }}
                />
              </div>

              <div className="psych-sct-timer-note">
                <FiInfo />
                <span>
                  The timer applies to the entire section, not to each
                  sentence individually. You may answer in any order.
                </span>
              </div>

              <div
                className={`psych-sct-sentence-list ${
                  screen === "urdu" ? "is-urdu" : ""
                }`}
                dir={screen === "urdu" ? "rtl" : "ltr"}
              >
                {activeSentences.map((sentence, index) => (
                  <article
                    className="psych-sct-sentence-item"
                    key={`${activeLanguage}-${index}`}
                  >
                    <label
                      className="psych-sct-sentence-label"
                      htmlFor={`sct-${activeLanguage}-${index}`}
                    >
                      <span className="psych-sct-sentence-number">
                        {index + 1}.
                      </span>
                      <span>{sentence}</span>
                    </label>

                    <textarea
                      id={`sct-${activeLanguage}-${index}`}
                      value={activeResponses[index] || ""}
                      onChange={(event) =>
                        updateResponse(
                          activeLanguage,
                          index,
                          event.target.value
                        )
                      }
                      placeholder={
                        screen === "english"
                          ? "Complete this sentence..."
                          : "یہاں اپنا جواب لکھیں..."
                      }
                      maxLength={300}
                      rows={2}
                      dir={screen === "urdu" ? "rtl" : "ltr"}
                      lang={screen === "urdu" ? "ur" : "en"}
                    />
                  </article>
                ))}
              </div>

              <div className="psych-sct-section-footer">
                <div className="psych-sct-save-note">
                  <FiShield />
                  <span>
                    Preview only. Responses are held in page memory and are
                    not saved to your account.
                  </span>
                </div>

                <button
                  type="button"
                  className="psych-sct-primary-button"
                  onClick={() => setShowSubmitConfirmation(true)}
                >
                  Submit {screen === "english" ? "English" : "Urdu"}
                  <FiSend />
                </button>
              </div>
            </section>
          )}

          {screen === "englishSubmitted" && (
            <section className="psych-sct-gate-card">
              <div className="psych-sct-success-icon">
                <FiCheckCircle />
              </div>

              <span className="psych-sct-eyebrow">SECTION 1 SUBMITTED</span>
              <h1>English Section Completed</h1>
              <p>
                Your English preview section has ended. The Urdu section is
                now ready to begin.
              </p>

              <div className="psych-sct-summary-stat">
                <strong>{englishAnswered} / 26</strong>
                <span>English sentences answered</span>
              </div>

              <div className="psych-sct-next-section">
                <div>
                  <span>UP NEXT</span>
                  <h2>Urdu Sentence Completion</h2>
                  <p>26 sentences · 6 minutes</p>
                </div>
                <FiLock />
              </div>

              <button
                type="button"
                className="psych-sct-primary-button psych-sct-full-button"
                onClick={startUrdu}
              >
                Start Urdu Section
                <FiArrowRight />
              </button>
            </section>
          )}

          {screen === "completed" && (
            <section className="psych-sct-completion-card">
              <div className="psych-sct-success-icon">
                <FiCheckCircle />
              </div>

              <span className="psych-sct-eyebrow">SCT PREVIEW COMPLETED</span>
              <h1>Both Sections Completed</h1>
              <p>
                You have completed the English and Urdu sections of this
                sample SCT.
              </p>

              <div className="psych-sct-final-summary">
                <article>
                  <span>English</span>
                  <strong>{englishAnswered} / 26</strong>
                  <small>Sentences answered</small>
                </article>

                <article>
                  <span>اردو</span>
                  <strong>{urduAnswered} / 26</strong>
                  <small>جملے مکمل کیے</small>
                </article>

                <article>
                  <span>Total</span>
                  <strong>{totalAnswered} / 52</strong>
                  <small>Responses entered</small>
                </article>
              </div>

              <div className="psych-sct-preview-warning">
                <FiLock />
                <p>
                  This was a frontend preview. No official submission or AI
                  evaluation has taken place.
                </p>
              </div>

              <button
                type="button"
                className="psych-sct-primary-button psych-sct-full-button"
                onClick={handleLeave}
              >
                Return to Assessment Instructions
                <FiArrowRight />
              </button>
            </section>
          )}

          {showSubmitConfirmation &&
            (screen === "english" || screen === "urdu") && (
              <div
                className="psych-sct-modal-backdrop"
                role="presentation"
                onMouseDown={(event) => {
                  if (event.target === event.currentTarget) {
                    setShowSubmitConfirmation(false);
                  }
                }}
              >
                <div
                  className="psych-sct-confirm-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="sct-confirm-title"
                >
                  <h2 id="sct-confirm-title">Submit this section?</h2>
                  <p>
                    You have answered {answeredCount} of 26 sentences.
                    Submitting will end this language section. You cannot
                    return to it afterward.
                  </p>

                  <div className="psych-sct-modal-actions">
                    <button
                      type="button"
                      className="psych-sct-secondary-button"
                      onClick={() => setShowSubmitConfirmation(false)}
                    >
                      Continue Answering
                    </button>

                    <button
                      type="button"
                      className="psych-sct-primary-button"
                      onClick={submitCurrentSection}
                    >
                      Confirm Submission
                      <FiSend />
                    </button>
                  </div>
                </div>
              </div>
            )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ISSBPsychSCT;
