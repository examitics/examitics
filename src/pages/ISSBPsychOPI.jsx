
import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiClock, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaClipboardList } from "react-icons/fa";

import Navbar from "../components/layout/navbar";
import psychOpiQuestionSets from "../data/opi/psychOpiQuestionSets";

import "../styles/opi.css";
import "../styles/ISSBPsychOPI.css";

const TEST_DURATION = 35 * 60;

const options = [
  { value: 1, label: "Strongly Agree" },
  { value: 2, label: "Agree" },
  { value: 3, label: "Slightly Agree" },
  { value: 4, label: "Neutral" },
  { value: 5, label: "Slightly Disagree" },
  { value: 6, label: "Disagree" },
  { value: 7, label: "Strongly Disagree" },
];

const ISSBPsychOPI = () => {
  const navigate = useNavigate();
  const { assessmentNumber } = useParams();

  const assessmentSet = Number(assessmentNumber);
  const isValidAssessment = [1, 2, 3].includes(assessmentSet);

  const opiQuestions = isValidAssessment
    ? psychOpiQuestionSets[assessmentSet] || []
    : [];

  const paletteRef = useRef(null);
  const changeTimeoutRef = useRef(null);

  const [isChanging, setIsChanging] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const totalQuestions = opiQuestions.length;
  const question = opiQuestions[currentQuestion];

  const answeredCount = Object.keys(answers).filter(
    (questionId) => answers[questionId] !== undefined
  ).length;

  const progress = totalQuestions
    ? (answeredCount / totalQuestions) * 100
    : 0;

  const getVisibleQuestions = () => {
    const visible = [];

    for (
      let index = currentQuestion - 2;
      index <= currentQuestion + 2;
      index++
    ) {
      if (index >= 0 && index < totalQuestions) {
        visible.push(index);
      }
    }

    return visible;
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(
      2,
      "0"
    )}`;
  };

  // 35-minute test timer
  useEffect(() => {
    if (isSubmitted) return undefined;

    if (timeLeft <= 0) {
      setIsSubmitted(true);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setTimeLeft((previous) => Math.max(0, previous - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [timeLeft, isSubmitted]);

  // Scroll the numbered palette to the current question
  useEffect(() => {
    const palette = paletteRef.current;
    if (!palette) return;

    const activeButton = palette.children[currentQuestion];

    activeButton?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [currentQuestion]);

  // Clear navigation animation timeout on unmount
  useEffect(() => {
    return () => {
      if (changeTimeoutRef.current) {
        window.clearTimeout(changeTimeoutRef.current);
      }
    };
  }, []);

  const handleAnswer = (value) => {
    if (!question || isSubmitted) return;

    setAnswers((previous) => ({
      ...previous,
      [question.id]: value,
    }));
  };

  const goToQuestion = (index) => {
    if (isSubmitted || index < 0 || index >= totalQuestions) return;

    if (changeTimeoutRef.current) {
      window.clearTimeout(changeTimeoutRef.current);
    }

    setIsChanging(true);

    changeTimeoutRef.current = window.setTimeout(() => {
      setCurrentQuestion(index);
      setIsChanging(false);
      changeTimeoutRef.current = null;
    }, 150);
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      goToQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      goToQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    if (isSubmitted) return;
    setIsSubmitted(true);
  };

  const handleReturn = () => {
    navigate("/profile/issb-psych-tests");
  };

  if (!isValidAssessment || totalQuestions === 0) {
    return (
      <>
        <Navbar />
        <div className="opi-page">
          <div className="opi-question-card">
            <h2>OPI assessment unavailable</h2>
            <p>
              The selected assessment or its OPI question set could not be
              loaded.
            </p>
            <button className="opi-nav-btn primary" onClick={handleReturn}>
              Return to ISSB Psych Tests
            </button>
          </div>
        </div>
      </>
    );
  }

  if (isSubmitted) {
    return (
      <>
        <Navbar />

        <div className="opi-page">
          <div className="opi-question-card psych-opi-completed">
            <div className="opi-test-info">
              <div className="opi-test-icon">
                <FaClipboardList />
              </div>

              <div>
                <h4>OPI TEST COMPLETED</h4>
                <p>Assessment {assessmentSet}</p>
              </div>
            </div>

            <h2>OPI response session completed</h2>

            <p>
              Answered {answeredCount} out of {totalQuestions} questions.
            </p>

            <p>
              {timeLeft === 0
                ? "The test ended when the 35-minute time limit was reached."
                : "You submitted the test manually."}
            </p>

            <p>
              This frontend prototype has not saved your responses to your
              account. Database submission and AI evaluation will be connected
              in a later implementation phase.
            </p>

            <button
              className="opi-nav-btn primary"
              onClick={handleReturn}
            >
              Return to ISSB Psych Tests
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="opi-page">
        {/* HEADER */}

        <div className="opi-header-card">
          <div className="opi-header-left">
            <div className="opi-test-info">
              <div className="opi-test-icon">
                <FaClipboardList />
              </div>

              <div>
                <h4>OPI TEST</h4>
                <p>Officer Potential Inventory</p>
              </div>
            </div>

            <div className="opi-progress-wrapper">
              <div className="opi-progress-top">
                <span>
                  Answered <strong>{answeredCount}</strong> / {totalQuestions}
                </span>

                <span>{Math.round(progress)}%</span>
              </div>

              <div className="opi-progress">
                <div
                  className="opi-progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          <div className="opi-timer">
            <FiClock />

            <div>
              <h2>{formatTime(timeLeft)}</h2>
              <span>TIME LEFT</span>
            </div>
          </div>
        </div>

        {/* QUESTION AND TRACKER */}

        <div className="opi-content">
          <div
            className={`opi-question-card ${
              isChanging ? "question-changing" : ""
            }`}
          >
            <p className="question-tag">QUESTION</p>

            <h2 className="question-text">
              <span>
                {String(currentQuestion + 1).padStart(2, "0")}.
              </span>{" "}
              {question.statement}
            </h2>

            {question.type === "situational" && (
              <div className="situational-badge">
                Situational Question
              </div>
            )}

            {/* ANSWER OPTIONS */}

            <div className="opi-options">
              {question.type === "situational"
                ? question.options.map((option, index) => (
                    <button
                      type="button"
                      key={`${question.id}-${index}`}
                      className={`opi-option-card ${
                        answers[question.id] === index + 1
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => handleAnswer(index + 1)}
                    >
                      <div className="option-circle" />
                      <div className="option-number">
                        {index + 1}
                      </div>
                      <div className="option-label">{option}</div>
                    </button>
                  ))
                : options.map((option) => (
                    <button
                      type="button"
                      key={option.value}
                      className={`opi-option-card ${
                        answers[question.id] === option.value
                          ? "selected"
                          : ""
                      }`}
                      onClick={() => handleAnswer(option.value)}
                    >
                      <div className="option-circle" />
                      <div className="option-number">
                        {option.value}
                      </div>
                      <div className="option-label">
                        {option.label}
                      </div>
                    </button>
                  ))}
            </div>

            {/* NAVIGATION */}

            <div className="opi-navigation">
              <button
                type="button"
                className="opi-nav-btn secondary"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                <FiChevronLeft />
                Previous
              </button>

              <button
                type="button"
                className="opi-nav-btn submit-btn"
                onClick={handleSubmit}
              >
                Submit Test
              </button>

              <button
                type="button"
                className="opi-nav-btn primary"
                onClick={handleNext}
                disabled={currentQuestion === totalQuestions - 1}
              >
                Next
                <FiChevronRight />
              </button>
            </div>

            {/* ALL 150 QUESTIONS PALETTE */}

            <div className="opi-palette" ref={paletteRef}>
              {opiQuestions.map((item, index) => (
                <button
                  type="button"
                  key={item.id}
                  className={`palette-btn
                    ${currentQuestion === index ? "active" : ""}
                    ${
                      answers[item.id] !== undefined
                        ? "answered"
                        : ""
                    }`}
                  onClick={() => goToQuestion(index)}
                  aria-label={`Question ${index + 1}${
                    answers[item.id] !== undefined
                      ? ", answered"
                      : ", unanswered"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT QUESTION TRACKER */}

          <div className="opi-tracker-container">
            <div className="opi-tracker-header">Questions</div>

            <div className="opi-tracker">
              {getVisibleQuestions().map((index) => {
                const questionId = opiQuestions[index]?.id;
                const isAnswered = answers[questionId] !== undefined;
                const isCurrent = index === currentQuestion;
                const isUpcoming = index > currentQuestion;

                return (
                  <button
                    type="button"
                    key={questionId}
                    className={`
                      tracker-item
                      ${isCurrent ? "current" : ""}
                      ${isAnswered ? "answered" : ""}
                      ${isUpcoming ? "upcoming" : ""}
                    `}
                    onClick={() => goToQuestion(index)}
                  >
                    <span className="tracker-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {isAnswered && !isCurrent && (
                      <span className="tracker-check">✓</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ISSBPsychOPI;
