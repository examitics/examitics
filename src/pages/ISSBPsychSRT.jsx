
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiInfo,
  FiTarget,
} from "react-icons/fi";
import "../styles/ISSBPsychSRT.css";

const SITUATION_DURATION = 120;
const MAX_RESPONSE_LENGTH = 1500;

const SRT_SITUATIONS = [
  {
    id: "situation-1",
    text: "You are travelling to an important examination when your vehicle suddenly breaks down on the way. You have very little time left. What would you do?",
  },
  {
    id: "situation-2",
    text: "During a group task, two members begin arguing and the team is unable to make progress. What would you do?",
  },
  {
    id: "situation-3",
    text: "You notice that one of your close friends is making a serious mistake that could negatively affect his future. What would you do?",
  },
  {
    id: "situation-4",
    text: "You are given an important responsibility, but you realise that you do not have enough experience to complete it confidently. What would you do?",
  },
  {
    id: "situation-5",
    text: "While working with a team, you discover that a member has not completed an important part of the assigned task. The deadline is approaching. What would you do?",
  },
];

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
};

const ISSBPsychSRT = () => {
  const navigate = useNavigate();
  const { assessmentNumber } = useParams();

  const assessmentNo = Number(assessmentNumber);
  const validAssessment = [1, 2, 3].includes(assessmentNo);

  const [screen, setScreen] = useState("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(SITUATION_DURATION);
  const [responses, setResponses] = useState({});
  const [finalizedSituations, setFinalizedSituations] = useState([]);
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);

  const currentSituation = SRT_SITUATIONS[currentIndex];
  const isLastSituation = currentIndex === SRT_SITUATIONS.length - 1;

  const completedCount = finalizedSituations.length;
  const progressPercentage = Math.round(
    (completedCount / SRT_SITUATIONS.length) * 100
  );

  const totalWords = useMemo(() => {
    return Object.values(responses)
      .join(" ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
  }, [responses]);

  useEffect(() => {
    if (!validAssessment) {
      navigate("/profile/issb-psych-tests", { replace: true });
    }
  }, [validAssessment, navigate]);

  // Frontend preview timer only. Backend integration will make
  // deadlines server-authoritative and preserve progress after refresh.
  useEffect(() => {
    if (screen !== "active") return undefined;

    if (secondsLeft <= 0) {
      finalizeCurrentSituation();
      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setSecondsLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [screen, secondsLeft, currentIndex]);

  if (!validAssessment) {
    return null;
  }

  function startTest() {
    setCurrentIndex(0);
    setSecondsLeft(SITUATION_DURATION);
    setFinalizedSituations([]);
    setResponses({});
    setScreen("active");
  }

  function updateResponse(value) {
    setResponses((previous) => ({
      ...previous,
      [currentSituation.id]: value,
    }));
  }

  function finalizeCurrentSituation() {
    setFinalizedSituations((previous) =>
      previous.includes(currentSituation.id)
        ? previous
        : [...previous, currentSituation.id]
    );

    if (isLastSituation) {
      setScreen("completed");
      return;
    }

    setCurrentIndex((previous) => previous + 1);
    setSecondsLeft(SITUATION_DURATION);
  }

  function handleExit() {
    setShowExitConfirmation(false);
    navigate(
      `/profile/issb-psych-assessment/${assessmentNo}/instructions`
    );
  }

  function returnToAssessment() {
    navigate("/profile/issb-psych-tests");
  }

  return (
    <div className="psych-srt-page">
      <Navbar />

      <main className="psych-srt-main">
        {screen === "intro" && (
          <section className="psych-srt-intro">
            <button
              type="button"
              className="psych-srt-back-button"
              onClick={() =>
                navigate(
                  `/profile/issb-psych-assessment/${assessmentNo}/instructions`
                )
              }
            >
              <FiArrowLeft />
              Back to instructions
            </button>

            <div className="psych-srt-intro-card">
              <div className="psych-srt-intro-icon">
                <FiTarget />
              </div>

              <span className="psych-srt-eyebrow">
                ASSESSMENT {assessmentNo} · TEST 4 OF 6
              </span>

              <h1>Situation Reaction Test (SRT)</h1>

              <p className="psych-srt-intro-description">
                You will be presented with five situations. Read each
                situation and write how you would respond.
              </p>

              <div className="psych-srt-overview">
                <div>
                  <strong>5</strong>
                  <span>Situations</span>
                </div>
                <div>
                  <strong>2 min</strong>
                  <span>Per situation</span>
                </div>
                <div>
                  <strong>10 min</strong>
                  <span>Total duration</span>
                </div>
              </div>

              <div className="psych-srt-instructions">
                <h2>Instructions</h2>
                <ul>
                  <li>
                    Only one situation is displayed at a time.
                  </li>
                  <li>
                    You have two minutes to write your response to each
                    situation.
                  </li>
                  <li>
                    You may submit your response early to continue.
                  </li>
                  <li>
                    When the timer reaches zero, your current response is
                    automatically finalized and the next situation appears.
                  </li>
                  <li>
                    You cannot return to a situation after moving forward.
                  </li>
                  <li>
                    All five responses will be considered together for
                    the eventual AI evaluation.
                  </li>
                </ul>
              </div>

              <div className="psych-srt-notice">
                <FiInfo />
                <p>
                  This is a frontend preview. Responses are held in page
                  memory and are not yet saved to your EXAMITICS account.
                  Refreshing or closing the page may lose your work.
                </p>
              </div>

              <button
                type="button"
                className="psych-srt-primary-button"
                onClick={startTest}
              >
                Start SRT
                <FiArrowRight />
              </button>
            </div>
          </section>
        )}

        {screen === "active" && (
          <section className="psych-srt-test">
            <header className="psych-srt-test-header">
              <div>
                <span className="psych-srt-eyebrow">
                  ASSESSMENT {assessmentNo} · SRT
                </span>
                <h1>Situation Reaction Test</h1>
                <p>
                  Situation {currentIndex + 1} of {SRT_SITUATIONS.length}
                </p>
              </div>

              <div
                className={`psych-srt-timer ${
                  secondsLeft <= 15 ? "psych-srt-timer-warning" : ""
                }`}
                aria-live="polite"
              >
                <FiClock />
                <div>
                  <span>Time remaining</span>
                  <strong>{formatTime(secondsLeft)}</strong>
                </div>
              </div>
            </header>

            <div className="psych-srt-progress">
              <div className="psych-srt-progress-label">
                <span>Situations completed</span>
                <strong>
                  {completedCount} / {SRT_SITUATIONS.length}
                </strong>
              </div>

              <div className="psych-srt-progress-track">
                <div
                  className="psych-srt-progress-fill"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            <div className="psych-srt-question-card">
              <div className="psych-srt-question-heading">
                <span>SITUATION {currentIndex + 1}</span>
                <span>{SRT_SITUATIONS.length} TOTAL</span>
              </div>

              <h2>{currentSituation.text}</h2>

              <div className="psych-srt-response-area">
                <div className="psych-srt-response-heading">
                  <label htmlFor="srt-response">
                    Your reaction
                  </label>
                  <span>
                    {(responses[currentSituation.id] || "").length} /{" "}
                    {MAX_RESPONSE_LENGTH}
                  </span>
                </div>

                <textarea
                  id="srt-response"
                  value={responses[currentSituation.id] || ""}
                  onChange={(event) =>
                    updateResponse(event.target.value)
                  }
                  maxLength={MAX_RESPONSE_LENGTH}
                  placeholder="Write what you would do in this situation..."
                  autoFocus
                />

                <p className="psych-srt-response-note">
                  Write a clear and direct response. Your answer is
                  automatically finalized when the timer expires.
                </p>
              </div>

              <div className="psych-srt-actions">
                <span className="psych-srt-no-back">
                  <FiInfo />
                  Previous situations cannot be reopened.
                </span>

                <button
                  type="button"
                  className="psych-srt-primary-button"
                  onClick={finalizeCurrentSituation}
                >
                  {isLastSituation
                    ? "Finish SRT"
                    : "Submit and continue"}
                  <FiArrowRight />
                </button>
              </div>
            </div>

            <div className="psych-srt-sequence">
              {SRT_SITUATIONS.map((situation, index) => {
                const isCompleted = finalizedSituations.includes(
                  situation.id
                );
                const isCurrent = index === currentIndex;

                return (
                  <div
                    key={situation.id}
                    className={`psych-srt-sequence-item ${
                      isCompleted ? "is-completed" : ""
                    } ${isCurrent ? "is-current" : ""}`}
                  >
                    {isCompleted ? (
                      <FiCheckCircle />
                    ) : (
                      <span>{index + 1}</span>
                    )}
                    <small>Situation {index + 1}</small>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="psych-srt-exit-button"
              onClick={() => setShowExitConfirmation(true)}
            >
              Exit test
            </button>
          </section>
        )}

        {screen === "completed" && (
          <section className="psych-srt-completion">
            <div className="psych-srt-completion-icon">
              <FiCheckCircle />
            </div>

            <span className="psych-srt-eyebrow">
              ASSESSMENT {assessmentNo} · SRT
            </span>

            <h1>SRT completed</h1>

            <p>
              You have completed all five situations in this frontend
              practice preview.
            </p>

            <div className="psych-srt-completion-stats">
              <div>
                <strong>{completedCount}</strong>
                <span>Situations finalized</span>
              </div>
              <div>
                <strong>{totalWords}</strong>
                <span>Words written</span>
              </div>
              <div>
                <strong>10 min</strong>
                <span>Maximum test time</span>
              </div>
            </div>

            <div className="psych-srt-notice">
              <FiInfo />
              <p>
                Your responses have not yet been saved to the server or
                evaluated by AI. Backend submission and evaluation will
                be connected in a later phase.
              </p>
            </div>

            <button
              type="button"
              className="psych-srt-primary-button"
              onClick={returnToAssessment}
            >
              Return to ISSB Psych Tests
              <FiArrowRight />
            </button>
          </section>
        )}
      </main>

      {showExitConfirmation && (
        <div className="psych-srt-modal-backdrop">
          <div
            className="psych-srt-confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="srt-exit-title"
          >
            <h2 id="srt-exit-title">Exit SRT?</h2>
            <p>
              Your responses are only stored in this page. Leaving now
              may cause you to lose all your SRT answers.
            </p>

            <div className="psych-srt-modal-actions">
              <button
                type="button"
                className="psych-srt-secondary-button"
                onClick={() => setShowExitConfirmation(false)}
              >
                Continue test
              </button>
              <button
                type="button"
                className="psych-srt-danger-button"
                onClick={handleExit}
              >
                Exit anyway
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default ISSBPsychSRT;
