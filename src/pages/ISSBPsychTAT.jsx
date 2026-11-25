
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiImage,
  FiInfo,
  FiLock,
  FiTarget,
} from "react-icons/fi";
import "../styles/ISSBPsychTAT.css";

const OBSERVATION_SECONDS = 30;
const WRITING_SECONDS = 210;

const TAT_STORIES = [
  {
    id: "picture-1",
    type: "picture",
    number: 1,
    title: "Picture Story 1",
    instruction:
      "Observe the picture carefully. Think about the situation, the people involved, and what might happen next.",
    imageLabel: "Picture 1",
  },
  {
    id: "picture-2",
    type: "picture",
    number: 2,
    title: "Picture Story 2",
    instruction:
      "Study the picture and consider the background, the present situation, and a possible outcome.",
    imageLabel: "Picture 2",
  },
  {
    id: "picture-3",
    type: "picture",
    number: 3,
    title: "Picture Story 3",
    instruction:
      "Observe the scene and think about the people, their circumstances, and the action taking place.",
    imageLabel: "Picture 3",
  },
  {
    id: "picture-4",
    type: "picture",
    number: 4,
    title: "Picture Story 4",
    instruction:
      "Look carefully at the picture and prepare a realistic story based on the scene.",
    imageLabel: "Picture 4",
  },
  {
    id: "sentence-1",
    type: "opening",
    number: 5,
    title: "Opening-Sentence Story 1",
    instruction:
      "Read the opening sentence and think about how the story could naturally continue.",
    openingSentence:
      "When the team realised that their plan had failed, Ali decided to...",
  },
  {
    id: "sentence-2",
    type: "opening",
    number: 6,
    title: "Opening-Sentence Story 2",
    instruction:
      "Read the opening sentence and prepare to continue it with a complete, coherent story.",
    openingSentence:
      "On his way home, Ahmed noticed that a young child was standing alone near the road...",
  },
];

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
};

const ISSBPsychTAT = () => {
  const navigate = useNavigate();
  const { assessmentNumber } = useParams();

  const assessmentNo = Number(assessmentNumber);
  const validAssessment = [1, 2, 3].includes(assessmentNo);

  const [screen, setScreen] = useState("intro");
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [phase, setPhase] = useState("observation");
  const [secondsLeft, setSecondsLeft] = useState(OBSERVATION_SECONDS);
  const [responses, setResponses] = useState({});
  const [finalizedStories, setFinalizedStories] = useState([]);
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);

  const currentStory = TAT_STORIES[currentStoryIndex];

  const completedCount = finalizedStories.length;
  const progressPercentage = Math.round(
    (completedCount / TAT_STORIES.length) * 100
  );

  const isLastStory = currentStoryIndex === TAT_STORIES.length - 1;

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

  // Server-side timers and response persistence will replace this
  // local frontend timer when the backend is integrated.
  useEffect(() => {
    if (screen !== "active") return undefined;

    if (secondsLeft <= 0) {
      if (phase === "observation") {
        setPhase("writing");
        setSecondsLeft(WRITING_SECONDS);
        return undefined;
      }

      setFinalizedStories((previous) =>
        previous.includes(currentStory.id)
          ? previous
          : [...previous, currentStory.id]
      );

      if (isLastStory) {
        setScreen("completed");
      } else {
        setCurrentStoryIndex((previous) => previous + 1);
        setPhase("observation");
        setSecondsLeft(OBSERVATION_SECONDS);
      }

      return undefined;
    }

    const timerId = window.setTimeout(() => {
      setSecondsLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [
    screen,
    phase,
    secondsLeft,
    currentStory,
    isLastStory,
  ]);

  if (!validAssessment) {
    return null;
  }

  const startAssessment = () => {
    setScreen("active");
    setCurrentStoryIndex(0);
    setPhase("observation");
    setSecondsLeft(OBSERVATION_SECONDS);
  };

  const updateResponse = (value) => {
    setResponses((previous) => ({
      ...previous,
      [currentStory.id]: value,
    }));
  };

  const handleExit = () => {
    setShowExitConfirmation(false);
    navigate(
      `/profile/issb-psych-assessment/${assessmentNo}/instructions`
    );
  };

  const handleManualSubmit = () => {
    setFinalizedStories((previous) =>
      previous.includes(currentStory.id)
        ? previous
        : [...previous, currentStory.id]
    );

    if (isLastStory) {
      setScreen("completed");
      return;
    }

    setCurrentStoryIndex((previous) => previous + 1);
    setPhase("observation");
    setSecondsLeft(OBSERVATION_SECONDS);
  };

  const returnToAssessment = () => {
    navigate("/profile/issb-psych-tests");
  };

  return (
    <div className="psych-tat-page">
      <Navbar />

      <main className="psych-tat-main">
        {screen === "intro" && (
          <section className="psych-tat-intro">
            <button
              type="button"
              className="psych-tat-back-button"
              onClick={() =>
                navigate(
                  `/profile/issb-psych-assessment/${assessmentNo}/instructions`
                )
              }
            >
              <FiArrowLeft />
              Back to instructions
            </button>

            <div className="psych-tat-intro-card">
              <div className="psych-tat-intro-icon">
                <FiTarget />
              </div>

              <span className="psych-tat-eyebrow">
                ASSESSMENT {assessmentNo} · TEST 3 OF 6
              </span>

              <h1>Thematic Apperception Test (TAT)</h1>

              <p className="psych-tat-intro-description">
                You will complete six stories. Four stories are based on
                pictures, followed by two stories that begin with an
                opening sentence.
              </p>

              <div className="psych-tat-overview-grid">
                <div>
                  <FiImage />
                  <strong>4 picture stories</strong>
                  <span>30 seconds observation + 3:30 writing each</span>
                </div>

                <div>
                  <FiTarget />
                  <strong>2 opening-sentence stories</strong>
                  <span>30 seconds thinking + 3:30 writing each</span>
                </div>

                <div>
                  <FiClock />
                  <strong>24 minutes</strong>
                  <span>Total test duration</span>
                </div>
              </div>

              <div className="psych-tat-instructions">
                <h2>Instructions</h2>

                <ul>
                  <li>
                    Each story has a 30-second observation or thinking
                    period followed by 3 minutes and 30 seconds for writing.
                  </li>
                  <li>
                    During the observation period, read the opening
                    sentence or observe the picture. The writing area
                    becomes available automatically.
                  </li>
                  <li>
                    You must complete the stories in the displayed order.
                    You cannot return to a previous story.
                  </li>
                  <li>
                    Each story is automatically finalized when its writing
                    time expires.
                  </li>
                  <li>
                    Your responses are held in this browser prototype.
                    Leaving or refreshing the page may lose your work.
                  </li>
                </ul>
              </div>

              <div className="psych-tat-warning">
                <FiInfo />
                <p>
                  This is a frontend preview. Timers and answers are not yet
                  saved to your EXAMITICS account. Do not refresh or close
                  this page during the test.
                </p>
              </div>

              <button
                type="button"
                className="psych-tat-primary-button"
                onClick={startAssessment}
              >
                Start TAT
                <FiArrowRight />
              </button>
            </div>
          </section>
        )}

        {screen === "active" && (
          <section className="psych-tat-test">
            <header className="psych-tat-test-header">
              <div>
                <span className="psych-tat-eyebrow">
                  ASSESSMENT {assessmentNo} · TAT
                </span>
                <h1>Thematic Apperception Test</h1>
                <p>
                  Story {currentStoryIndex + 1} of {TAT_STORIES.length}
                </p>
              </div>

              <div
                className={`psych-tat-timer ${
                  secondsLeft <= 10 ? "psych-tat-timer-warning" : ""
                }`}
                aria-live="polite"
              >
                <FiClock />
                <div>
                  <span>
                    {phase === "observation"
                      ? currentStory.type === "picture"
                        ? "Observation time"
                        : "Thinking time"
                      : "Writing time"}
                  </span>
                  <strong>{formatTime(secondsLeft)}</strong>
                </div>
              </div>
            </header>

            <div className="psych-tat-progress">
              <div className="psych-tat-progress-label">
                <span>Stories finalized</span>
                <strong>
                  {completedCount} / {TAT_STORIES.length}
                </strong>
              </div>
              <div className="psych-tat-progress-track">
                <div
                  className="psych-tat-progress-fill"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            <div className="psych-tat-story-card">
              <div className="psych-tat-story-heading">
                <div>
                  <span className="psych-tat-story-number">
                    STORY {currentStory.number}
                  </span>
                  <h2>{currentStory.title}</h2>
                </div>

                <span className="psych-tat-story-type">
                  {currentStory.type === "picture"
                    ? "Picture-based"
                    : "Opening sentence"}
                </span>
              </div>

              <p className="psych-tat-story-instruction">
                {currentStory.instruction}
              </p>

              {currentStory.type === "picture" ? (
                <div className="psych-tat-picture-placeholder">
                  <FiImage />
                  <strong>{currentStory.imageLabel}</strong>
                  <span>
                    Picture asset will be inserted here before the
                    assessment is released.
                  </span>
                </div>
              ) : (
                <div className="psych-tat-opening-sentence">
                  <span>Continue this story:</span>
                  <p>{currentStory.openingSentence}</p>
                </div>
              )}

              {phase === "observation" ? (
                <div className="psych-tat-phase-message">
                  <FiLock />
                  <div>
                    <strong>
                      {currentStory.type === "picture"
                        ? "Observe the picture"
                        : "Think about the opening sentence"}
                    </strong>
                    <p>
                      The writing area will unlock automatically when
                      the 30-second timer ends.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="psych-tat-writing-area">
                  <div className="psych-tat-writing-heading">
                    <label htmlFor="tat-story-response">
                      Your story
                    </label>
                    <span>
                      {(
                        responses[currentStory.id] || ""
                      ).length} / 5000 characters
                    </span>
                  </div>

                  <textarea
                    id="tat-story-response"
                    value={responses[currentStory.id] || ""}
                    onChange={(event) =>
                      updateResponse(event.target.value)
                    }
                    maxLength={5000}
                    placeholder="Write your complete story here..."
                    autoFocus
                  />

                  <p className="psych-tat-writing-note">
                    Your response is retained in this page while you
                    continue through the six stories. The writing timer
                    cannot be paused.
                  </p>

                  <button
                    type="button"
                    className="psych-tat-primary-button psych-tat-submit-button"
                    onClick={handleManualSubmit}
                  >
                    {isLastStory
                      ? "Finish TAT"
                      : "Submit story and continue"}
                    <FiArrowRight />
                  </button>
                </div>
              )}
            </div>

            <div className="psych-tat-bottom-note">
              <FiInfo />
              <span>
                You are on story {currentStoryIndex + 1}. Future stories
                remain locked until this story is finalized.
              </span>
            </div>

            <button
              type="button"
              className="psych-tat-exit-button"
              onClick={() => setShowExitConfirmation(true)}
            >
              Exit test
            </button>
          </section>
        )}

        {screen === "completed" && (
          <section className="psych-tat-completion">
            <div className="psych-tat-completion-icon">
              <FiCheckCircle />
            </div>

            <span className="psych-tat-eyebrow">
              ASSESSMENT {assessmentNo} · TAT
            </span>

            <h1>TAT practice completed</h1>

            <p>
              You have reached the end of all six stories in this
              frontend prototype.
            </p>

            <div className="psych-tat-completion-stats">
              <div>
                <strong>6</strong>
                <span>Stories presented</span>
              </div>
              <div>
                <strong>{completedCount}</strong>
                <span>Stories finalized</span>
              </div>
              <div>
                <strong>{totalWords}</strong>
                <span>Words written</span>
              </div>
            </div>

            <div className="psych-tat-completion-notice">
              <FiInfo />
              <p>
                Your responses have not been submitted to the EXAMITICS
                server or evaluated by AI. Backend submission and
                evaluation will be connected in a later implementation
                phase.
              </p>
            </div>

            <button
              type="button"
              className="psych-tat-primary-button"
              onClick={returnToAssessment}
            >
              Return to ISSB Psych Tests
              <FiArrowRight />
            </button>
          </section>
        )}
      </main>

      {showExitConfirmation && (
        <div className="psych-tat-modal-backdrop">
          <div
            className="psych-tat-confirm-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tat-exit-title"
          >
            <h2 id="tat-exit-title">Exit TAT?</h2>
            <p>
              Your current answers are only stored in this page. Leaving
              now may cause you to lose all TAT responses.
            </p>

            <div className="psych-tat-modal-actions">
              <button
                type="button"
                className="psych-tat-secondary-button"
                onClick={() => setShowExitConfirmation(false)}
              >
                Continue test
              </button>
              <button
                type="button"
                className="psych-tat-danger-button"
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

export default ISSBPsychTAT;
