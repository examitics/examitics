
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiInfo,
  FiLock,
  FiSend,
  FiShield,
} from "react-icons/fi";

import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import "../styles/ISSBPsychWAT.css";

// PREVIEW SETTINGS ONLY.
// Replace these with the published test version from Supabase later.
const DEMO_SECONDS_PER_WORD = 10;

const DEMO_WORDS = [
  "Courage",
  "Family",
  "Challenge",
  "Success",
  "Honesty",
  "Fear",
  "Leader",
  "Failure",
  "Trust",
  "Duty",
  "Friend",
  "Future",
  "Decision",
  "Discipline",
  "Responsibility",
];

function formatTime(seconds) {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

function ISSBPsychWAT() {
  const navigate = useNavigate();
  const { assessmentNumber } = useParams();

  const parsedAssessmentNumber = Number(assessmentNumber);
  const validAssessment = [1, 2, 3].includes(parsedAssessmentNumber);

  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [responses, setResponses] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(DEMO_SECONDS_PER_WORD);
  const [showSubmitConfirmation, setShowSubmitConfirmation] = useState(false);

  const answerRef = useRef("");
  const responsesRef = useRef({});
  const finishedRef = useRef(false);

  const currentWord = DEMO_WORDS[currentIndex];
  const totalWords = DEMO_WORDS.length;
  const answeredCount = Object.values(responses).filter(
    (value) => value.trim().length > 0
  ).length;

  const progressPercentage = ((currentIndex + 1) / totalWords) * 100;

  useEffect(() => {
    answerRef.current = answer;
  }, [answer]);

  useEffect(() => {
    responsesRef.current = responses;
  }, [responses]);

  function saveCurrentResponse() {
    const updatedResponses = {
      ...responsesRef.current,
      [currentIndex]: answerRef.current.trim(),
    };

    responsesRef.current = updatedResponses;
    setResponses(updatedResponses);

    return updatedResponses;
  }

  function finishTest(finalResponses = responsesRef.current) {
    if (finishedRef.current) return;

    finishedRef.current = true;
    setResponses(finalResponses);
    setCompleted(true);
    setStarted(false);
    setShowSubmitConfirmation(false);
  }

  function advanceToNextWord() {
    if (finishedRef.current) return;

    saveCurrentResponse();

    if (currentIndex >= totalWords - 1) {
      finishTest();
      return;
    }

    setCurrentIndex((previous) => previous + 1);
    setAnswer("");
    answerRef.current = "";
    setSecondsLeft(DEMO_SECONDS_PER_WORD);
  }

  useEffect(() => {
    if (!started || completed) return undefined;

    const timerId = window.setInterval(() => {
      setSecondsLeft((previous) => {
        if (previous <= 1) {
          window.clearInterval(timerId);
          advanceToNextWord();
          return 0;
        }

        return previous - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [started, completed, currentIndex]);

  function startTest() {
    finishedRef.current = false;
    setCurrentIndex(0);
    setResponses({});
    responsesRef.current = {};
    setAnswer("");
    answerRef.current = "";
    setSecondsLeft(DEMO_SECONDS_PER_WORD);
    setCompleted(false);
    setShowSubmitConfirmation(false);
    setStarted(true);
  }

  function handleAnswerChange(event) {
    const value = event.target.value;
    setAnswer(value);
    answerRef.current = value;
  }

  function handleSubmit() {
    const finalResponses = {
      ...responsesRef.current,
      [currentIndex]: answerRef.current.trim(),
    };

    responsesRef.current = finalResponses;
    setResponses(finalResponses);
    setShowSubmitConfirmation(false);
    finishTest(finalResponses);
  }

  function handleExit() {
    navigate(
      `/profile/issb-psych-assessment/${parsedAssessmentNumber}/instructions`
    );
  }

  if (!validAssessment) {
    return (
      <>
        <Navbar />
        <main className="psych-wat-page">
          <div className="psych-wat-error">
            <FiInfo />
            <h2>Assessment not found</h2>
            <p>Please select a valid assessment.</p>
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

      <main className="psych-wat-page">
        <div className="psych-wat-container">
          <div className="psych-wat-topbar">
            <button
              type="button"
              className="psych-wat-back"
              onClick={handleExit}
            >
              <FiArrowLeft />
              Assessment Instructions
            </button>

            <span className="psych-wat-assessment-label">
              Assessment {parsedAssessmentNumber}
            </span>
          </div>

          {!started && !completed && (
            <section className="psych-wat-intro">
              <div className="psych-wat-intro-icon">
                <FiClock />
              </div>

              <span className="psych-wat-eyebrow">
                Digital Psychological Test
              </span>

              <h1>Word Association Test</h1>

              <p>
                You will see one word at a time. Write the first meaningful
                thought or sentence that comes to your mind. Keep your
                responses natural, clear, and concise.
              </p>

              <div className="psych-wat-intro-details">
                <div>
                  <strong>{totalWords}</strong>
                  <span>Sample words</span>
                </div>
                <div>
                  <strong>{DEMO_SECONDS_PER_WORD}s</strong>
                  <span>Demo time per word</span>
                </div>
                <div>
                  <strong>1</strong>
                  <span>Response per word</span>
                </div>
              </div>

              <div className="psych-wat-demo-warning">
                <FiInfo />
                <p>
                  This is a development preview using sample prompts and a
                  placeholder timer. It does not record a real assessment
                  attempt.
                </p>
              </div>

              <button
                type="button"
                className="psych-wat-primary-button"
                onClick={startTest}
              >
                Start WAT Preview
                <FiArrowRight />
              </button>
            </section>
          )}

          {started && !completed && (
            <section className="psych-wat-test-card">
              <div className="psych-wat-test-header">
                <div>
                  <span className="psych-wat-eyebrow">Word Association Test</span>
                  <h1>Write your response</h1>
                </div>

                <div
                  className={`psych-wat-timer ${
                    secondsLeft <= 3 ? "is-warning" : ""
                  }`}
                >
                  <FiClock />
                  <span>{formatTime(secondsLeft)}</span>
                </div>
              </div>

              <div className="psych-wat-progress-info">
                <span>
                  Word {currentIndex + 1} of {totalWords}
                </span>
                <span>{answeredCount} answered</span>
              </div>

              <div className="psych-wat-progress-track">
                <div
                  className="psych-wat-progress-fill"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>

              <div className="psych-wat-word-area">
                <span className="psych-wat-word-label">YOUR WORD</span>
                <h2 key={currentIndex}>{currentWord}</h2>
                <p>Write the first meaningful response that comes to mind.</p>
              </div>

              <label className="psych-wat-answer-label" htmlFor="wat-answer">
                Your response
              </label>

              <textarea
                id="wat-answer"
                value={answer}
                onChange={handleAnswerChange}
                placeholder="Type your response here..."
                maxLength={500}
                rows={4}
                autoFocus
              />

              <div className="psych-wat-answer-footer">
                <span>{answer.length}/500 characters</span>
                <span>Time remaining: {formatTime(secondsLeft)}</span>
              </div>

              <div className="psych-wat-test-actions">
                <button
                  type="button"
                  className="psych-wat-secondary-button"
                  onClick={() => setShowSubmitConfirmation(true)}
                >
                  Finish Test
                </button>

                <button
                  type="button"
                  className="psych-wat-primary-button"
                  onClick={advanceToNextWord}
                >
                  {currentIndex === totalWords - 1
                    ? "Complete WAT"
                    : "Next Word"}
                  <FiArrowRight />
                </button>
              </div>

              <div className="psych-wat-save-note">
                <FiShield />
                <span>
                  Preview only: responses are held in page memory and are not
                  saved to your account.
                </span>
              </div>
            </section>
          )}

          {completed && (
            <section className="psych-wat-completion">
              <div className="psych-wat-completion-icon">
                <FiCheckCircle />
              </div>

              <span className="psych-wat-eyebrow">Preview completed</span>
              <h1>WAT Preview Finished</h1>
              <p>
                You have reached the end of this sample test. Review your
                responses below.
              </p>

              <div className="psych-wat-result-stats">
                <div>
                  <strong>{totalWords}</strong>
                  <span>Total prompts</span>
                </div>
                <div>
                  <strong>{answeredCount}</strong>
                  <span>Answered prompts</span>
                </div>
                <div>
                  <strong>{totalWords - answeredCount}</strong>
                  <span>Blank prompts</span>
                </div>
              </div>

              <div className="psych-wat-review-list">
                {DEMO_WORDS.map((word, index) => (
                  <article key={`${word}-${index}`}>
                    <div className="psych-wat-review-word">
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{word}</strong>
                    </div>
                    <p>
                      {responses[index] || (
                        <em>No response entered</em>
                      )}
                    </p>
                  </article>
                ))}
              </div>

              <div className="psych-wat-completion-notice">
                <FiLock />
                <p>
                  This preview has not been submitted to EXAMITICS. The
                  production version will save a submission and send it for
                  evaluation through the secure backend.
                </p>
              </div>

              <div className="psych-wat-completion-actions">
                <button
                  type="button"
                  className="psych-wat-secondary-button"
                  onClick={handleExit}
                >
                  Back to Instructions
                </button>

                <button
                  type="button"
                  className="psych-wat-primary-button"
                  onClick={startTest}
                >
                  Try Preview Again
                  <FiArrowRight />
                </button>
              </div>
            </section>
          )}

          {showSubmitConfirmation && started && (
            <div
              className="psych-wat-modal-backdrop"
              role="presentation"
              onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                  setShowSubmitConfirmation(false);
                }
              }}
            >
              <div
                className="psych-wat-confirm-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="wat-confirm-title"
              >
                <h2 id="wat-confirm-title">Finish this preview?</h2>
                <p>
                  The remaining words will be left unanswered. You can review
                  the responses entered so far after finishing.
                </p>

                <div className="psych-wat-modal-actions">
                  <button
                    type="button"
                    className="psych-wat-secondary-button"
                    onClick={() => setShowSubmitConfirmation(false)}
                  >
                    Continue Test
                  </button>

                  <button
                    type="button"
                    className="psych-wat-primary-button"
                    onClick={handleSubmit}
                  >
                    Finish Preview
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

export default ISSBPsychWAT;
