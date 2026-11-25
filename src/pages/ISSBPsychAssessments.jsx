
import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiAward,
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
import { useAuth } from "../context/AuthContext";

import "../styles/ISSBPsychAssessments.css";

const ASSESSMENTS = [
  {
    number: 1,
    title: "Assessment 1",
    subtitle: "Psychological Assessment — Set 1",
    description:
      "Complete the first complete set of digital ISSB psychological practice tests.",
    tests: ["WAT", "SCT", "TAT", "SRT", "Self Description", "OPI"],
  },
  {
    number: 2,
    title: "Assessment 2",
    subtitle: "Psychological Assessment — Set 2",
    description:
      "Work through a second set of psychological practice exercises and receive a separate assessment report.",
    tests: ["WAT", "SCT", "TAT", "SRT", "Self Description", "OPI"],
  },
  {
    number: 3,
    title: "Assessment 3",
    subtitle: "Psychological Assessment — Set 3",
    description:
      "Complete the third assessment set and review your individual assessment report.",
    tests: ["WAT", "SCT", "TAT", "SRT", "Self Description", "OPI"],
  },
];

const TEST_DESCRIPTIONS = {
  WAT: "Word Association Test",
  SCT: "Sentence Completion Test",
  TAT: "Thematic Apperception Test",
  SRT: "Situation Reaction Test",
  "Self Description": "Self Description",
  OPI: "Officer Personality Interview",
};

function ISSBPsychAssessments() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const displayName =
    profile?.full_name?.trim() ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Candidate";

  const handleBack = () => {
    navigate("/profile");
  };

  return (
    <>
      <Navbar />

      <main className="psych-assessments-page">
        <div className="psych-assessments-container">
          <button
            type="button"
            className="psych-back-button"
            onClick={handleBack}
          >
            <FiArrowLeft />
            Back to Dashboard
          </button>

          <section className="psych-hero">
            <div className="psych-hero-content">
              <span className="psych-eyebrow">
                EXAMITICS · CANDIDATE PORTAL
              </span>

              <h1>ISSB Psychological Assessments</h1>

              <p>
                Welcome, <strong>{displayName}</strong>. Prepare through
                structured digital psychological practice and review
                evidence-based feedback on your responses.
              </p>

              <div className="psych-hero-points">
                <span>
                  <FiCheckCircle />
                  Six psychological tests per assessment
                </span>
                <span>
                  <FiCheckCircle />
                  Individual AI-assisted feedback
                </span>
                <span>
                  <FiCheckCircle />
                  Consolidated assessment report
                </span>
              </div>
            </div>

            <div className="psych-hero-art" aria-hidden="true">
              <div className="psych-art-orbit psych-art-orbit-one" />
              <div className="psych-art-orbit psych-art-orbit-two" />

              <div className="psych-art-center">
                <FiTarget />
              </div>

              <div className="psych-art-chip psych-art-chip-top">
                <FiBookOpen />
                <span>Practice</span>
              </div>

              <div className="psych-art-chip psych-art-chip-bottom">
                <FiAward />
                <span>Assessment</span>
              </div>
            </div>
          </section>

          <section className="psych-notice" aria-label="Preview notice">
            <div className="psych-notice-icon">
              <FiInfo />
            </div>

            <div>
              <strong>Frontend preview — access integration pending</strong>
              <p>
                These assessment cards are currently a visual preview.
                Live activation, expiry dates, saved progress and report
                availability will appear after the secure backend is
                implemented.
              </p>
            </div>
          </section>
<button
  type="button"
  className="psych-biodata-entry-button"
  onClick={() => navigate("/profile/issb-psych-biodata")}
>
  <FiFileText />
  Complete / Update Your Biodata
  <FiArrowRight />
</button>
          <section className="psych-overview">
            <div className="psych-section-heading">
              <div>
                <span className="psych-eyebrow">YOUR PROGRAM</span>
                <h2>Choose an assessment</h2>
                <p>
                  Each assessment contains six tests and produces its own
                  individual report.
                </p>
              </div>

              <div className="psych-assessment-count">
                <FiFileText />
                <span>3 Assessment Sets</span>
              </div>
            </div>

            <div className="psych-assessment-grid">
              {ASSESSMENTS.map((assessment) => (
                <article
                  className="psych-assessment-card"
                  key={assessment.number}
                >
                  <div className="psych-card-top">
                    <div className="psych-card-number">
                      0{assessment.number}
                    </div>

                    <span className="psych-access-status">
                      <FiLock />
                      Not connected
                    </span>
                  </div>

                  <div className="psych-card-title">
                    <h3>{assessment.title}</h3>
                    <span>{assessment.subtitle}</span>
                  </div>

                  <p className="psych-card-description">
                    {assessment.description}
                  </p>

                  <div className="psych-card-divider" />

                  <div className="psych-card-meta">
                    <span>
                      <FiBookOpen />
                      6 tests
                    </span>

                    <span>
                      <FiClock />
                      30-day access
                    </span>
                  </div>

                  <div className="psych-test-list-heading">
                    Included tests
                  </div>

                  <div className="psych-test-list">
                    {assessment.tests.map((test) => (
                      <div className="psych-test-item" key={test}>
                        <span className="psych-test-check">
                          <FiCheckCircle />
                        </span>

                        <span>{test}</span>

                        <small>{TEST_DESCRIPTIONS[test]}</small>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="psych-assessment-button"
                    disabled
                    title="Assessment access will be enabled after backend integration."
                  >
                    <FiLock />
                    Access integration pending
                  </button>

                  <p className="psych-card-footnote">
                    Access is activated individually by the EXAMITICS
                    administration team.
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="psych-how-it-works">
            <div className="psych-section-heading">
              <div>
                <span className="psych-eyebrow">ASSESSMENT PROCESS</span>
                <h2>How it works</h2>
                <p>
                  Each assessment follows the same structured sequence.
                </p>
              </div>
            </div>

            <div className="psych-process-grid">
              <div className="psych-process-step">
                <div className="psych-process-icon">
                  <FiFileText />
                </div>
                <span>01</span>
                <h3>Digital Biodata</h3>
                <p>
                  Complete your shared candidate biodata before starting
                  an assessment.
                </p>
              </div>

              <div className="psych-process-step">
                <div className="psych-process-icon">
                  <FiBookOpen />
                </div>
                <span>02</span>
                <h3>Six Tests</h3>
                <p>
                  Complete WAT, SCT, TAT, SRT, Self Description and OPI
                  in sequence.
                </p>
              </div>

              <div className="psych-process-step">
                <div className="psych-process-icon">
                  <FiTarget />
                </div>
                <span>03</span>
                <h3>AI Evaluation</h3>
                <p>
                  Your submitted responses are evaluated with structured
                  practice feedback.
                </p>
              </div>

              <div className="psych-process-step">
                <div className="psych-process-icon">
                  <FiAward />
                </div>
                <span>04</span>
                <h3>Final Report</h3>
                <p>
                  Review individual evaluations and your consolidated
                  assessment report.
                </p>
              </div>
            </div>
          </section>

          <section className="psych-support-card">
            <div className="psych-support-icon">
              <FiShield />
            </div>

            <div className="psych-support-copy">
              <h3>Access is managed by EXAMITICS</h3>
              <p>
                Assessment access is granted by an administrator.
                Contact the EXAMITICS team through its official WhatsApp
                channel to discuss access.
              </p>
            </div>

            <div className="psych-support-label">
              <FiLock />
              Admin controlled
            </div>
          </section>

          <div className="psych-disclaimer">
            <strong>Important:</strong> These assessments are intended
            for educational practice and self-development. AI feedback
            is not an official ISSB evaluation, selection prediction or
            clinical psychological diagnosis.
          </div>

          <button
            type="button"
            className="psych-bottom-back"
            onClick={handleBack}
          >
            Return to your dashboard
            <FiArrowRight />
          </button>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ISSBPsychAssessments;
