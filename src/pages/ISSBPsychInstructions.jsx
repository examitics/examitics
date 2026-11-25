
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBookOpen,
  FiCheckCircle,
  FiClock,
  FiFileText,
  FiInfo,
  FiLock,
  FiShield,
  FiTarget,
} from "react-icons/fi";

import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import "../styles/ISSBPsychInstructions.css";

const TESTS = [
  {
    number: "01",
    name: "Word Association Test",
    shortName: "WAT",
    description: "Respond to words with your immediate thoughts.",
  },
  {
    number: "02",
    name: "Sentence Completion Test",
    shortName: "SCT",
    description: "Complete sentence prompts naturally and meaningfully.",
  },
  {
    number: "03",
    name: "Thematic Apperception Test",
    shortName: "TAT",
    description: "Interpret pictures and write relevant stories.",
  },
  {
    number: "04",
    name: "Situation Reaction Test",
    shortName: "SRT",
    description: "Describe how you would respond to everyday situations.",
  },
  {
    number: "05",
    name: "Self Description",
    shortName: "SD",
    description: "Describe yourself from different perspectives.",
  },
  {
    number: "06",
    name: "Officer Personality Interview",
    shortName: "OPI",
    description: "Respond to structured personal interview questions.",
  },
];

function ISSBPsychInstructions() {
  const navigate = useNavigate();
  const { assessmentNumber } = useParams();

  const parsedNumber = Number(assessmentNumber);
  const isValidAssessment = [1, 2, 3].includes(parsedNumber);
  const assessmentTitle = `Assessment ${parsedNumber}`;

  if (!isValidAssessment) {
    return (
      <>
        <Navbar />
        <main className="psych-instructions-page">
          <div className="psych-instructions-error">
            <FiInfo />
            <h2>Assessment not found</h2>
            <p>Please return to the ISSB Psych Tests page and select a valid assessment.</p>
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

      <main className="psych-instructions-page">
        <div className="psych-instructions-container">
          <button
            type="button"
            className="psych-instructions-back"
            onClick={() => navigate("/profile/issb-psych-tests")}
          >
            <FiArrowLeft />
            Back to Assessments
          </button>

          <section className="psych-instructions-hero">
            <div className="psych-instructions-eyebrow">
              <FiTarget />
              ISSB Psychological Assessment
            </div>

            <h1>{assessmentTitle} Instructions</h1>

            <p>
              Read these instructions carefully before beginning your
              psychological practice assessment.
            </p>

            <div className="psych-instructions-meta">
              <span>
                <FiBookOpen />
                6 Tests
              </span>
              <span>
                <FiClock />
                Timed test sections
              </span>
              <span>
                <FiFileText />
                Individual feedback and report
              </span>
            </div>
          </section>

          <section className="psych-instructions-section">
            <div className="psych-instructions-section-heading">
              <span className="psych-instructions-section-icon">
                <FiBookOpen />
              </span>
              <div>
                <h2>Assessment sequence</h2>
                <p>Complete the tests in the following order.</p>
              </div>
            </div>

            <div className="psych-instructions-test-list">
              {TESTS.map((test, index) => (
                <div className="psych-instructions-test" key={test.shortName}>
                  <div className="psych-instructions-test-number">
                    {test.number}
                  </div>

                  <div className="psych-instructions-test-content">
                    <div className="psych-instructions-test-title">
                      <h3>{test.name}</h3>
                      <span>{test.shortName}</span>
                    </div>
                    <p>{test.description}</p>
                  </div>

                  {index < TESTS.length - 1 && (
                    <div className="psych-instructions-test-connector" />
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="psych-instructions-section">
            <div className="psych-instructions-section-heading">
              <span className="psych-instructions-section-icon">
                <FiInfo />
              </span>
              <div>
                <h2>Important rules</h2>
                <p>Understand these rules before starting.</p>
              </div>
            </div>

            <div className="psych-instructions-rules">
              <article className="psych-instructions-rule">
                <FiCheckCircle />
                <div>
                  <h3>Complete tests in order</h3>
                  <p>
                    The next test becomes available after the previous test
                    has been successfully submitted.
                  </p>
                </div>
              </article>

              <article className="psych-instructions-rule">
                <FiClock />
                <div>
                  <h3>Timer and automatic submission</h3>
                  <p>
                    Each timed test uses a server-controlled deadline. When
                    time expires, the system is designed to submit the latest
                    responses saved before the deadline.
                  </p>
                </div>
              </article>

              <article className="psych-instructions-rule">
                <FiShield />
                <div>
                  <h3>Saved progress and resuming</h3>
                  <p>
                    Your saved responses can be resumed if you leave a test.
                    The original deadline continues to apply; leaving the
                    page does not reset the timer.
                  </p>
                </div>
              </article>

              <article className="psych-instructions-rule">
                <FiLock />
                <div>
                  <h3>One attempt per test</h3>
                  <p>
                    Each test is intended to have one attempt in each
                    assessment. Technical failures should be handled without
                    consuming an additional attempt.
                  </p>
                </div>
              </article>

              <article className="psych-instructions-rule">
                <FiFileText />
                <div>
                  <h3>Report availability</h3>
                  <p>
                    Your assessment report becomes available after all six
                    tests have been submitted and their evaluations have
                    completed. Completed reports remain accessible to you.
                  </p>
                </div>
              </article>
            </div>
          </section>

          <section className="psych-instructions-notice">
            <FiInfo />
            <div>
              <h3>Access and validity</h3>
              <p>
                Assessment access is activated by an EXAMITICS administrator.
                The initial access period is 30 days. If you start an
                assessment while your access is active, you can continue and
                resume that assessment after the access period expires,
                unless an administrator revokes access. Expiry prevents
                starting a new assessment.
              </p>
            </div>
          </section>

          <section className="psych-instructions-disclaimer">
            <h3>Important disclaimer</h3>
            <p>
              These assessments provide educational practice and AI-generated
              feedback. They are not official ISSB tests or official ISSB
              scoring. Reports do not provide clinical diagnoses, guarantee
              selection outcomes, or determine your suitability for military
              service.
            </p>
          </section>

          <section className="psych-instructions-next">
            <div>
              <h2>Ready to prepare?</h2>
              <p>
                Review and complete your digital biodata before beginning
                your assessment.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/profile/issb-psych-biodata")}
            >
              Review Digital Biodata
              <FiArrowRight />
            </button>
          </section>

          <div className="psych-instructions-preview-note">
            <FiLock />
            <span>
              Assessment start is not connected yet. Your responses and
              assessment progress will not be recorded from this preview.
            </span>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ISSBPsychInstructions;
