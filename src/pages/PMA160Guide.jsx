
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

import Navbar from "../components/layout/navbar";
import Footer from "../components/layout/footer";
import BreadcrumbSchema from "../components/seo/BreadcrumbSchema";

import {
  FiChevronDown,
  FiBookOpen,
  FiCalendar,
  FiCheckCircle,
  FiClipboard,
  FiFileText,
  FiShield,
  FiTarget,
  FiActivity,
  FiAlertCircle,
  FiArrowRight,
  FiExternalLink,
} from "react-icons/fi";

import "../styles/PMA160Guide.css";

const PMA160Guide = () => {
  const [openArticle, setOpenArticle] = useState(null);
  const [scrollTarget, setScrollTarget] = useState(null);

  // Open the selected article and scroll to its details.
  useEffect(() => {
    if (!scrollTarget) return;

    const articleElement = document.getElementById(
      `pma160-article-${scrollTarget}`
    );

    if (articleElement) {
      articleElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setScrollTarget(null);
  }, [openArticle, scrollTarget]);

  // Topic cards always open the selected article.
  const handleTopicClick = (id) => {
    setOpenArticle(id);
    setScrollTarget(id);
  };

  // Article headings work as a single-open accordion.
  const toggleArticle = (id) => {
    setOpenArticle((current) => (current === id ? null : id));
  };

  const articles = [
    {
      id: "eligibility",
      number: "01",
      icon: <FiClipboard />,
      title: "PMA Long Course 160 Eligibility Criteria",
      subtitle: "Age, education, marks, nationality and marital status",
      content: (
        <>
          <p>
            Candidates planning to apply for PMA Long Course 160 should
            understand the eligibility requirements before beginning
            their preparation. Eligibility depends on the candidate's
            educational qualification, age, marital status, nationality,
            physical standards and medical fitness.
          </p>

          <h3>1. Educational Qualification</h3>
          <p>
            Candidates may apply through the relevant educational or
            service category, depending on their qualification.
            Common entry categories include:
          </p>

          <ul>
            <li>Intermediate or equivalent qualification.</li>
            <li>Two-year graduation or equivalent qualification.</li>
            <li>Four-year graduation or equivalent qualification.</li>
            <li>Eligible serving Armed Forces personnel.</li>
          </ul>

          <h3>2. Age Limit</h3>
          <p>
            The age category depends on the candidate's educational
            qualification and service status. Age is calculated on
            the cut-off date specified in the applicable recruitment
            instructions.
          </p>

          <div className="pma160-table-wrap">
            <table className="pma160-table">
              <thead>
                <tr>
                  <th>Candidate Category</th>
                  <th>Age Category</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Intermediate or equivalent</td>
                  <td>17–22 years</td>
                </tr>
                <tr>
                  <td>
                    Two-year graduates and serving Navy / PAF personnel
                  </td>
                  <td>17–23 years</td>
                </tr>
                <tr>
                  <td>Four-year graduates</td>
                  <td>17–24 years</td>
                </tr>
                <tr>
                  <td>Serving Pakistan Army soldiers</td>
                  <td>17–25 years</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Applicable age relaxations differ by category. Candidates
            should calculate their age using the cut-off date and
            relaxation conditions stated in the recruitment instructions.
          </p>

          <h3>3. Minimum Academic Marks</h3>
          <ul>
            <li>
              <strong>Intermediate candidates:</strong> Generally,
              at least 60% marks in FA, FSc or equivalent.
            </li>
            <li>
              <strong>Specified-area candidates:</strong> A 55%
              marks provision applies to eligible candidates from
              designated areas, subject to the relevant domicile
              and study-location conditions.
            </li>
            <li>
              <strong>Graduates:</strong> Generally, at least 60%
              marks in graduation and 50% marks in FA/FSc or
              equivalent.
            </li>
            <li>
              <strong>Serving Army soldiers:</strong> Generally,
              at least 50% marks in FA/FSc or equivalent.
            </li>
          </ul>

          <h3>4. Hope Certificate for Class 12 Students</h3>
          <p>
            Students who have passed HSSC Part-I (First Year) with
            at least 60% marks and are currently studying in HSSC
            Part-II (Class 12) can apply through the Hope Certificate
            route, subject to the applicable recruitment instructions.
          </p>

          <ul>
            <li>
              The candidate must have passed HSSC Part-I.
            </li>
            <li>
              The candidate should have secured at least 60% marks
              in Part-I for the standard Intermediate category.
            </li>
            <li>
              The candidate must be studying in HSSC Part-II
              (Class 12) or appearing in the final examination.
            </li>
            <li>
              The Hope Certificate must be issued by the Head
              of the educational institution.
            </li>
            <li>
              The candidate must submit the final HSSC result
              according to the instructions and deadline given
              by the recruitment authorities.
            </li>
          </ul>

          <div className="pma160-info-note">
            <FiCheckCircle />
            <div>
              <strong>Important for Class 12 Students</strong>
              <p>
                You do not necessarily have to wait for your complete
                HSSC result before applying. If you have passed
                HSSC Part-I with the required marks and are studying
                in Class 12, you can apply using a Hope Certificate
                issued by your institution's Head, subject to the
                applicable recruitment instructions.
              </p>
            </div>
          </div>

          <h3>5. Marital Status</h3>
          <p>
            The applicable marital-status requirements depend on
            the candidate's category and service status. Civilian
            candidates are generally required to be unmarried.
            Eligible married serving personnel may fall under
            separate service-related conditions.
          </p>

          <h3>6. Nationality</h3>
          <p>
            Applicants must meet the nationality and other legal
            requirements prescribed by Pakistan Army recruitment
            authorities. Candidates holding dual nationality
            should check the applicable requirements concerning
            renunciation of other nationality upon final selection.
          </p>

          <h3>7. Gender</h3>
          <p>
            PMA Long Course regular commission entry is for
            male candidates.
          </p>

          <h3>8. Physical and Medical Fitness</h3>
          <p>
            Candidates must meet the prescribed physical and
            medical standards for their recruitment category.
            Medical fitness is assessed by authorized medical
            personnel.
          </p>

          <h3>9. Minimum Height and Weight</h3>
          <ul>
            <li>
              <strong>Minimum height:</strong> 5 feet 4 inches
              (162.5 cm).
            </li>
            <li>
              <strong>Weight:</strong> According to the prescribed
              Body Mass Index (BMI) and medical standards.
            </li>
          </ul>

          <div className="pma160-info-note">
            <FiAlertCircle />
            <div>
              <strong>Check your own category carefully.</strong>
              <p>
                Age, marks and relaxation conditions differ
                between categories. Candidates should check
                the relevant conditions before submitting
                their applications.
              </p>
            </div>
          </div>
        </>
      ),
    },

    {
      id: "education",
      number: "02",
      icon: <FiBookOpen />,
      title: "Educational Requirements for PMA 160",
      subtitle: "Intermediate, Class 12, A-Level and graduates",
      content: (
        <>
          <p>
            Educational qualification is one of the most important
            factors in determining eligibility for PMA Long Course
            160. Candidates should identify the correct category
            for their completed or currently pursued qualification.
          </p>

          <h3>1. Intermediate Candidates</h3>
          <p>
            Candidates with FSc, FA, ICS, I.Com or another
            recognized equivalent qualification can apply
            through the Intermediate category if they meet
            the applicable academic and age requirements.
          </p>

          <ul>
            <li>
              Standard Intermediate requirement: at least 60%
              marks in FA/FSc or equivalent.
            </li>
            <li>
              Eligible candidates from specified areas may
              qualify under the 55% marks provision.
            </li>
          </ul>

          <h3>2. Students Currently Studying in Class 12</h3>
          <p>
            Students who have passed HSSC Part-I and are currently
            studying in HSSC Part-II (Second Year / Class 12)
            can also apply through the Hope Certificate route.
          </p>

          <p>
            This provision allows eligible students to begin
            the application process without waiting for their
            complete Intermediate result.
          </p>

          <h3>Hope Certificate Requirements</h3>
          <ul>
            <li>
              The candidate must have passed HSSC Part-I
              with at least 60% marks.
            </li>
            <li>
              The candidate must be studying in HSSC Part-II
              or appearing in the final examination.
            </li>
            <li>
              The certificate must be issued by the Head
              of the educational institution.
            </li>
            <li>
              The certificate should confirm the candidate's
              academic status and expected completion of
              Intermediate education.
            </li>
            <li>
              The final HSSC result must be submitted according
              to the recruitment instructions.
            </li>
          </ul>

          <div className="pma160-info-note">
            <FiCheckCircle />
            <div>
              <strong>For First-Year Passed Students</strong>
              <p>
                If you have passed HSSC Part-I with the required
                marks and are now studying in Class 12, you can
                apply using a Hope Certificate issued by your
                college or institution's Head, subject to the
                applicable recruitment conditions.
              </p>
            </div>
          </div>

          <h3>3. A-Level Candidates</h3>
          <p>
            Candidates with A-Level qualifications should ensure
            that their qualification meets the applicable
            equivalence and academic requirements. An IBCC
            equivalence certificate may be required depending
            on the qualification and where it was completed.
          </p>

          <h3>4. Two-Year Graduation Candidates</h3>
          <p>
            Candidates holding a recognized two-year bachelor's
            degree can apply through the relevant graduate
            category, subject to the applicable age and marks
            conditions.
          </p>

          <ul>
            <li>Generally, at least 60% marks in graduation.</li>
            <li>
              Generally, at least 50% marks in FA/FSc
              or equivalent.
            </li>
          </ul>

          <h3>5. Four-Year Graduation Candidates</h3>
          <p>
            Candidates holding a recognized four-year degree,
            such as BS, BA Honours, BBA or BPA, may apply
            through the four-year graduate category.
          </p>

          <ul>
            <li>Generally, at least 60% marks in graduation.</li>
            <li>
              Generally, at least 50% marks in FA/FSc
              or equivalent.
            </li>
          </ul>

          <h3>6. Serving Pakistan Navy and PAF Personnel</h3>
          <p>
            Serving personnel of the Pakistan Navy and Pakistan
            Air Force may apply through their applicable service
            and educational category if they meet the relevant
            conditions.
          </p>

          <h3>7. Serving Pakistan Army Soldiers</h3>
          <p>
            Serving Army soldiers have a separate educational
            and age category. The commonly stated Intermediate
            requirement is at least 50% marks in FA/FSc or
            equivalent.
          </p>

          <h3>8. Verification of Academic Documents</h3>
          <p>
            Candidates should ensure that their marks sheets
            and certificates are genuine and correctly issued.
            Where a certificate has not been issued or a
            duplicate or revised marks sheet is being used,
            the relevant verification documents may be required.
          </p>

          <div className="pma160-info-note">
            <FiAlertCircle />
            <div>
              <strong>Choose the correct qualification category.</strong>
              <p>
                A candidate's degree, Intermediate marks,
                age and service status must correspond to
                the category under which they apply.
              </p>
            </div>
          </div>
        </>
      ),
    },

    {
      id: "registration",
      number: "03",
      icon: <FiCalendar />,
      title: "PMA 160 Registration Date and Application Procedure",
      subtitle: "Expected announcement, online registration and AS&RCs",
      content: (
        <>
          <p>
            Candidates can apply for PMA Long Course through
            the official Pakistan Army recruitment portal or
            by visiting a designated Army Selection and
            Recruitment Centre (AS&RC), according to the
            recruitment instructions.
          </p>

          <h3>Expected PMA 160 Announcement</h3>
          <p>
            PMA Long Course 160 is expected to be announced
            around <strong>March 2027</strong>, based on
            previous recruitment-cycle patterns.
          </p>

          <p>
            Candidates should start preparing now, keep their
            educational documents ready and regularly check
            the official recruitment portal for the
            advertisement and registration schedule.
          </p>

          <div className="pma160-info-note">
            <FiCalendar />
            <div>
              <strong>Expected around March 2027</strong>
              <p>
                March 2027 is an expected announcement period,
                not a confirmed registration date. The actual
                schedule will be announced by Pakistan Army.
              </p>
            </div>
          </div>

          <h3>How to Apply Online</h3>
          <ol>
            <li>
              Visit the official Pakistan Army recruitment website.
            </li>
            <li>
              Find the PMA Long Course 160 recruitment announcement.
            </li>
            <li>
              Read the eligibility conditions and application
              instructions carefully.
            </li>
            <li>
              Select the appropriate educational or service category.
            </li>
            <li>
              Complete the registration form with accurate
              personal and educational information.
            </li>
            <li>
              Review your information before submitting
              the application.
            </li>
            <li>
              Follow the instructions for selecting or receiving
              your test schedule.
            </li>
            <li>
              Download or print the registration slip if instructed.
            </li>
          </ol>

          <h3>Registration Through an AS&RC</h3>
          <p>
            Candidates who need assistance with registration
            or eligibility can visit their nearest Army
            Selection and Recruitment Centre. The centre
            can guide applicants about the relevant
            registration procedure and required documents.
          </p>

          <a
            href="https://joinpakarmy.gov.pk/"
            target="_blank"
            rel="noopener noreferrer"
            className="pma160-external-link"
          >
            Official Pakistan Army Recruitment Portal
            <FiExternalLink />
          </a>

          <h3>Documents to Prepare</h3>
          <ul>
            <li>CNIC or B-Form, as applicable.</li>
            <li>Father's or guardian's CNIC copy, where required.</li>
            <li>Matriculation certificate and marks sheet.</li>
            <li>Intermediate certificate and marks sheet.</li>
            <li>Graduation documents, where applicable.</li>
            <li>IBCC equivalence certificate, where applicable.</li>
            <li>Domicile, if required.</li>
            <li>Recent photographs, if required.</li>
            <li>
              Hope Certificate for eligible students currently
              studying in Class 12.
            </li>
            <li>
              Registration and test documents specified
              in the recruitment notice.
            </li>
          </ul>

          <h3>Documents for Class 12 Students</h3>
          <p>
            Students applying through the Hope Certificate route
            should keep their HSSC Part-I marks sheet and the
            original Hope Certificate issued by the Head of
            their educational institution ready.
          </p>

          <p>
            They should also be prepared to submit their final
            HSSC result within the period and according to the
            procedure specified by the recruitment authorities.
          </p>
        </>
      ),
    },

    {
      id: "initial-test",
      number: "04",
      icon: <FiTarget />,
      title: "PMA 160 Initial Test Pattern and Syllabus",
      subtitle: "Verbal intelligence, non-verbal intelligence and academics",
      content: (
        <>
          <p>
            The initial selection process for PMA Long Course
            has traditionally included computerized intelligence
            and academic assessments. Candidates should prepare
            for reasoning questions and relevant academic concepts.
          </p>

          <h3>1. Verbal Intelligence</h3>
          <p>
            Verbal intelligence preparation may include vocabulary,
            analogies, sentence completion, coding and decoding,
            number relationships and other reasoning exercises.
          </p>

          <ul>
            <li>Synonyms and antonyms.</li>
            <li>Word relationships and analogies.</li>
            <li>Sentence completion.</li>
            <li>Alphabet and number series.</li>
            <li>Coding and decoding.</li>
            <li>Classification and odd-one-out questions.</li>
            <li>Logical reasoning.</li>
          </ul>

          <h3>2. Non-Verbal Intelligence</h3>
          <p>
            Non-verbal reasoning practice may involve figure
            patterns, visual sequences, shapes, similarities
            and logical relationships between diagrams.
          </p>

          <ul>
            <li>Figure series and pattern completion.</li>
            <li>Figure classification.</li>
            <li>Mirror and water images.</li>
            <li>Shape relationships and rotation.</li>
            <li>Missing figure questions.</li>
            <li>Visual sequences.</li>
          </ul>

          <h3>3. Academic Preparation</h3>
          <p>
            Candidates should revise relevant academic concepts,
            particularly English, mathematics, general knowledge
            and other subjects specified by the recruitment
            test instructions.
          </p>

          <ul>
            <li>
              <strong>English:</strong> Grammar, vocabulary,
              comprehension and sentence correction.
            </li>
            <li>
              <strong>Mathematics:</strong> Arithmetic,
              percentages, ratios, averages and basic algebra.
            </li>
            <li>
              <strong>Pakistan Studies:</strong> History,
              geography and important national events.
            </li>
            <li>
              <strong>Islamic Studies:</strong> Basic Islamic
              knowledge and important concepts.
            </li>
            <li>
              <strong>General Knowledge:</strong> Current affairs,
              important personalities and general facts.
            </li>
            <li>
              <strong>Science:</strong> Fundamental concepts
              from relevant academic subjects.
            </li>
          </ul>

          <h3>4. How to Prepare</h3>
          <ol>
            <li>Practise questions under timed conditions.</li>
            <li>Improve speed without sacrificing accuracy.</li>
            <li>Review incorrect answers after every test.</li>
            <li>Practise verbal and non-verbal questions daily.</li>
            <li>Revise academic subjects regularly.</li>
            <li>
              Become familiar with computer-based test interfaces.
            </li>
          </ol>

          <div className="pma160-resource-box">
            <h3>Practise for the PMA Initial Test</h3>
            <p>
              Use EXAMITICS practice tests to develop familiarity
              with intelligence and academic question formats.
            </p>
            <Link to="/mock" className="pma160-inline-link">
              Explore PMA Mock Tests <FiArrowRight />
            </Link>
          </div>
        </>
      ),
    },

    {
      id: "physical",
      number: "05",
      icon: <FiActivity />,
      title: "PMA 160 Physical Test Requirements",
      subtitle: "Fitness, running and physical preparation",
      content: (
        <>
          <p>
            Physical fitness is an important part of the PMA
            Long Course selection process. Candidates should
            prepare for the physical assessment while following
            the applicable standards and instructions.
          </p>

          <h3>Areas to Prepare</h3>
          <ul>
            <li>Running endurance and cardiovascular fitness.</li>
            <li>Push-ups and upper-body strength.</li>
            <li>Sit-ups and core strength.</li>
            <li>Chin-ups and general body conditioning.</li>
            <li>Overall stamina and physical endurance.</li>
          </ul>

          <h3>Preparation Advice</h3>
          <ul>
            <li>Build running distance gradually.</li>
            <li>Maintain a consistent fitness routine.</li>
            <li>Practise exercises with correct technique.</li>
            <li>Allow adequate recovery between workouts.</li>
            <li>Maintain a balanced diet and proper hydration.</li>
            <li>Avoid sudden increases in exercise intensity.</li>
          </ul>

          <h3>Suggested Preparation Routine</h3>
          <ol>
            <li>Begin with light jogging and gradually increase endurance.</li>
            <li>Practise push-ups and sit-ups consistently.</li>
            <li>Include suitable strength and mobility exercises.</li>
            <li>Maintain a regular sleep schedule.</li>
            <li>Track your performance and improve gradually.</li>
          </ol>

          <div className="pma160-info-note">
            <FiAlertCircle />
            <div>
              <strong>Follow the applicable physical test instructions.</strong>
              <p>
                Candidates should confirm the actual running
                timings, repetitions and other physical standards
                from the relevant recruitment instructions.
              </p>
            </div>
          </div>
        </>
      ),
    },

    {
      id: "medical",
      number: "06",
      icon: <FiShield />,
      title: "PMA 160 Medical Requirements",
      subtitle: "Medical examination and fitness assessment",
      content: (
        <>
          <p>
            Candidates must meet the medical fitness standards
            applicable to their recruitment category. Medical
            assessment is carried out by authorized medical
            personnel.
          </p>

          <h3>1. Height and Weight</h3>
          <ul>
            <li>
              Commonly stated minimum height: 5 feet 4 inches
              (162.5 cm).
            </li>
            <li>
              Weight must meet the applicable BMI and medical
              standards.
            </li>
          </ul>

          <h3>2. General Areas of Assessment</h3>
          <ul>
            <li>General physical health and medical history.</li>
            <li>Vision and eyesight assessment.</li>
            <li>Hearing and other relevant medical checks.</li>
            <li>Height, weight and physical measurements.</li>
            <li>Posture, joints and physical movement.</li>
            <li>Other examinations required by medical authorities.</li>
          </ul>

          <h3>3. Initial Medical Examination</h3>
          <p>
            Candidates undergo preliminary medical assessment
            during the selection process at the relevant
            recruitment centre. Candidates should follow
            the instructions given by medical staff.
          </p>

          <h3>4. Detailed Medical Examination</h3>
          <p>
            Candidates who progress through subsequent
            selection stages may be called for a detailed
            medical examination at a designated military
            medical facility, according to the recruitment
            procedure.
          </p>

          <h3>5. Medical Preparation Advice</h3>
          <ul>
            <li>Maintain a healthy and balanced lifestyle.</li>
            <li>Keep relevant medical records available.</li>
            <li>Seek medical advice for existing health concerns.</li>
            <li>Provide accurate information during assessment.</li>
          </ul>

          <div className="pma160-info-note">
            <FiAlertCircle />
            <div>
              <strong>Medical fitness is decided by authorized doctors.</strong>
              <p>
                An online article cannot determine whether a
                particular candidate is medically fit. The
                decision rests with the authorized military
                medical authorities.
              </p>
            </div>
          </div>
        </>
      ),
    },

    {
      id: "issb",
      number: "07",
      icon: <FiTarget />,
      title: "PMA 160 ISSB Selection and Preparation",
      subtitle: "Psychological assessment, group tasks and interviews",
      content: (
        <>
          <p>
            Candidates who successfully progress through the
            initial selection stages may be nominated for the
            Inter Services Selection Board (ISSB), according
            to the applicable recruitment procedure.
          </p>

          <h3>1. Psychological Assessment</h3>
          <p>
            Psychological assessments are designed to understand
            a candidate's personality, thinking patterns,
            emotional responses and decision-making approach.
          </p>

          <ul>
            <li>
              <strong>WAT – Word Association Test:</strong>{" "}
              Candidates respond to words with short,
              spontaneous sentences.
            </li>
            <li>
              <strong>SCT – Sentence Completion Test:</strong>{" "}
              Candidates complete unfinished sentences.
            </li>
            <li>
              <strong>Picture Story Writing:</strong>{" "}
              Candidates observe a picture and write a story
              based on it.
            </li>
            <li>
              <strong>Self-Description:</strong>{" "}
              Candidates describe themselves from different
              perspectives.
            </li>
          </ul>

          <h3>2. Group Testing Officer (GTO) Tasks</h3>
          <p>
            GTO activities assess how candidates communicate,
            cooperate, solve problems and contribute to a team.
          </p>

          <ul>
            <li>Group discussion.</li>
            <li>Group planning exercise.</li>
            <li>Progressive group task.</li>
            <li>Half group task.</li>
            <li>Individual obstacles.</li>
            <li>Command task.</li>
            <li>Final group task.</li>
          </ul>

          <h3>3. Interview</h3>
          <p>
            The interview helps assess a candidate's background,
            confidence, communication, awareness and personal
            suitability.
          </p>

          <p>Prepare to discuss topics such as:</p>
          <ul>
            <li>Family and educational background.</li>
            <li>Personal interests, hobbies and achievements.</li>
            <li>Reasons for joining the Pakistan Army.</li>
            <li>Pakistan's history and current affairs.</li>
            <li>General knowledge and national issues.</li>
            <li>Personal strengths, weaknesses and experiences.</li>
          </ul>

          <h3>4. How to Prepare for ISSB</h3>
          <ul>
            <li>Develop clear and confident communication.</li>
            <li>Read newspapers and follow current affairs.</li>
            <li>Practise expressing ideas in a structured way.</li>
            <li>Participate in healthy group discussions.</li>
            <li>Improve teamwork and problem-solving skills.</li>
            <li>Develop self-awareness and emotional control.</li>
            <li>Be genuine instead of memorizing artificial answers.</li>
          </ul>

          <h3>5. After ISSB</h3>
          <p>
            Candidates recommended by ISSB proceed through
            the remaining selection requirements, including
            the prescribed medical examination and final
            merit-based selection by the competent Army
            authorities.
          </p>

          <div className="pma160-resource-box">
            <h3>Explore ISSB Preparation Resources</h3>
            <p>
              Learn about psychological assessments and the
              ISSB selection process through EXAMITICS.
            </p>
            <Link to="/issb-1" className="pma160-inline-link">
              Explore ISSB Preparation <FiArrowRight />
            </Link>
          </div>
        </>
      ),
    },

    {
      id: "preparation",
      number: "08",
      icon: <FiFileText />,
      title: "How to Prepare for PMA Long Course 160",
      subtitle: "A practical preparation plan for candidates",
      content: (
        <>
          <p>
            Candidates do not need to wait for the registration
            announcement to begin preparing. A structured routine
            can help improve academic knowledge, reasoning ability,
            physical fitness and communication skills.
          </p>

          <h3>1. Verbal Intelligence Preparation</h3>
          <ul>
            <li>Practise vocabulary and word relationships.</li>
            <li>Solve analogies and sentence completion questions.</li>
            <li>Practise coding, decoding and number series.</li>
            <li>Attempt timed verbal intelligence tests.</li>
          </ul>

          <h3>2. Non-Verbal Intelligence Preparation</h3>
          <ul>
            <li>Practise figure series and pattern recognition.</li>
            <li>Solve mirror and water image questions.</li>
            <li>Work on missing figure questions.</li>
            <li>Improve speed through timed practice.</li>
          </ul>

          <h3>3. Academic Preparation</h3>
          <ul>
            <li>Revise English grammar and vocabulary.</li>
            <li>Practise basic mathematics every day.</li>
            <li>Review Pakistan Studies and general knowledge.</li>
            <li>Revise relevant science concepts.</li>
            <li>Follow national and international current affairs.</li>
          </ul>

          <h3>4. Physical Fitness</h3>
          <ul>
            <li>Build running endurance gradually.</li>
            <li>Practise push-ups and sit-ups consistently.</li>
            <li>Include strength and mobility exercises.</li>
            <li>Maintain balanced nutrition and proper sleep.</li>
          </ul>

          <h3>5. Communication and Personality Development</h3>
          <ul>
            <li>Practise speaking clearly in English and Urdu.</li>
            <li>Develop confidence in expressing your opinions.</li>
            <li>Read newspapers and discuss current affairs.</li>
            <li>Take part in group activities.</li>
            <li>Improve discipline, punctuality and teamwork.</li>
          </ul>

          <h3>6. Suggested Daily Preparation Routine</h3>
          <div className="pma160-table-wrap">
            <table className="pma160-table">
              <thead>
                <tr>
                  <th>Activity</th>
                  <th>Suggested Time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Verbal intelligence practice</td>
                  <td>30 minutes</td>
                </tr>
                <tr>
                  <td>Non-verbal intelligence practice</td>
                  <td>30 minutes</td>
                </tr>
                <tr>
                  <td>Academic revision</td>
                  <td>45–60 minutes</td>
                </tr>
                <tr>
                  <td>General knowledge and current affairs</td>
                  <td>20 minutes</td>
                </tr>
                <tr>
                  <td>Physical training</td>
                  <td>30–45 minutes</td>
                </tr>
                <tr>
                  <td>Review mistakes and weak areas</td>
                  <td>15 minutes</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>7. Use Mock Tests to Evaluate Progress</h3>
          <p>
            Attempt timed practice tests and review your performance.
            Identify weak areas and use the results to plan your
            next practice session.
          </p>

          <div className="pma160-resource-box">
            <h3>Start Your PMA Preparation Today</h3>
            <p>
              Practise verbal, non-verbal and academic questions
              using the EXAMITICS PMA Mock Center.
            </p>
            <Link to="/mock" className="pma160-inline-link">
              Start PMA Mock Tests <FiArrowRight />
            </Link>
          </div>
        </>
      ),
    },

    {
      id: "faq",
      number: "09",
      icon: <FiBookOpen />,
      title: "Frequently Asked Questions About PMA 160",
      subtitle: "Common questions from upcoming PMA candidates",
      content: (
        <>
          <div className="pma160-faq">
            <h3>When is PMA Long Course 160 expected to be announced?</h3>
            <p>
              PMA Long Course 160 is expected to be announced
              around March 2027, based on previous recruitment
              cycles. This is an estimate, not a confirmed
              registration date. Candidates should follow
              the official Pakistan Army recruitment portal
              for the actual announcement.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>Can students studying in Class 12 apply for PMA 160?</h3>
            <p>
              Yes. Students who have passed HSSC Part-I with
              at least 60% marks and are currently studying
              in HSSC Part-II (Class 12) can apply through
              the Hope Certificate route, subject to the
              applicable recruitment instructions.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>What is a Hope Certificate?</h3>
            <p>
              A Hope Certificate is issued by the Head of
              an educational institution. It confirms the
              candidate's academic status and is used by
              eligible students who have passed HSSC Part-I
              and are appearing in or studying for Part-II.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>How many marks are required in HSSC Part-I for a Hope Certificate?</h3>
            <p>
              The commonly stated Hope Certificate provision
              requires at least 60% marks in HSSC Part-I for
              the standard Intermediate category. Candidates
              should check the applicable recruitment
              instructions for their category.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>Who should issue the Hope Certificate?</h3>
            <p>
              The Hope Certificate should be issued by the
              Head of the candidate's educational institution,
              such as the Principal or authorized Head of
              the college.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>Do Class 12 students need to submit their final HSSC result?</h3>
            <p>
              Yes. Candidates applying through the Hope
              Certificate route must submit their final
              HSSC result according to the deadline and
              procedure specified by the recruitment
              authorities.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>What is the age limit for PMA 160?</h3>
            <p>
              The age category depends on educational
              qualification and service status. Common
              categories include 17–22 years for Intermediate
              candidates, 17–23 years for two-year graduates
              and serving Navy/PAF personnel, 17–24 years
              for four-year graduates and 17–25 years for
              serving Army soldiers. Candidates should
              check the applicable cut-off date and
              relaxation conditions.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>Can ICS students apply for PMA 160?</h3>
            <p>
              Candidates with ICS can apply through the
              relevant Intermediate category if they meet
              the applicable academic, age and other
              eligibility requirements.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>Can A-Level students apply?</h3>
            <p>
              A-Level candidates should ensure that their
              qualification meets the applicable equivalence
              and academic requirements. An IBCC equivalence
              certificate may be required.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>What tests should I prepare for PMA 160?</h3>
            <p>
              Candidates can begin preparing for verbal
              intelligence, non-verbal intelligence,
              academic assessments, physical fitness
              and subsequent selection stages.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>Are EXAMITICS PMA mock tests official Army tests?</h3>
            <p>
              No. EXAMITICS is an independent exam-preparation
              platform. Its mock tests are educational
              practice resources and are not official
              Pakistan Army examinations.
            </p>
          </div>

          <div className="pma160-faq">
            <h3>Where can I register for PMA 160?</h3>
            <p>
              Candidates should use the official Pakistan
              Army recruitment portal or visit a designated
              Army Selection and Recruitment Centre,
              following the applicable registration
              instructions.
            </p>
            <a
              href="https://joinpakarmy.gov.pk/"
              target="_blank"
              rel="noopener noreferrer"
              className="pma160-external-link"
            >
              Official Recruitment Portal <FiExternalLink />
            </a>
          </div>
        </>
      ),
    },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "PMA Long Course 160 – Eligibility, Registration and Complete Preparation Guide",
    description:
      "A complete PMA Long Course 160 guide covering eligibility, educational requirements, Hope Certificate for Class 12 students, expected announcement, registration, initial test preparation, physical fitness and ISSB.",
    author: {
      "@type": "Organization",
      name: "EXAMITICS",
      url: "https://www.examitics.com/",
    },
    publisher: {
      "@type": "Organization",
      name: "EXAMITICS",
      url: "https://www.examitics.com/",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://www.examitics.com/pma-long-course-160",
    },
    datePublished: "2026-12-10",
    dateModified: "2026-12-11",
  };

  return (
    <>
      <Helmet>
        <title>
          PMA Long Course 160 – Eligibility, Registration & Preparation |
          EXAMITICS
        </title>

        <meta
          name="description"
          content="Explore the PMA Long Course 160 guide covering eligibility, age limits, education, Hope Certificate for Class 12 students, expected March 2027 announcement, registration, initial test preparation, physical and medical requirements and ISSB."
        />

        <meta
          name="keywords"
          content="PMA Long Course 160, PMA 160, PMA 160 eligibility criteria, PMA 160 age limit, PMA 160 registration, PMA 160 expected date, PMA 160 March 2027, PMA 160 Hope Certificate, Class 12 students PMA 160, PMA 160 initial test, PMA 160 syllabus, PMA 160 preparation, Pakistan Army PMA Long Course"
        />

        <meta name="author" content="EXAMITICS" />
        <meta name="robots" content="index, follow" />

        <link
          rel="canonical"
          href="https://www.examitics.com/pma-long-course-160"
        />

        <meta
          property="og:title"
          content="PMA Long Course 160 – Complete Eligibility & Preparation Guide"
        />
        <meta
          property="og:description"
          content="Read the PMA 160 guide covering eligibility, Class 12 Hope Certificate, expected announcement, registration, initial test preparation, physical requirements and ISSB."
        />
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="EXAMITICS" />
        <meta
          property="og:url"
          content="https://www.examitics.com/pma-long-course-160"
        />
        <meta
          property="og:image"
          content="https://www.examitics.com/images/pma-lc-guide.png"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="PMA Long Course 160 – EXAMITICS"
        />
        <meta
          name="twitter:description"
          content="PMA 160 eligibility, Hope Certificate for Class 12 students, expected announcement, registration and preparation guide."
        />
        <meta
          name="twitter:image"
          content="https://www.examitics.com/images/pma-lc-guide.png"
        />

        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      </Helmet>

      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "https://www.examitics.com/",
          },
          {
            name: "PMA Long Course 160",
            url: "https://www.examitics.com/pma-long-course-160",
          },
        ]}
      />

      <Navbar />

      <main className="pma160-page">
        {/* HERO */}
        <section className="pma160-hero">
          <div className="pma160-hero-inner">
            <div className="pma160-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>PMA Long Course 160</span>
            </div>

            <span className="pma160-hero-label">
              EXAMITICS • PMA PREPARATION GUIDE
            </span>

            <h1>
              PMA Long Course 160
              <span>Complete Eligibility & Preparation Guide</span>
            </h1>

            <p>
              Everything upcoming PMA candidates need to understand
              about eligibility, educational requirements, Hope
              Certificate for Class 12 students, registration,
              initial tests, physical fitness and ISSB preparation.
            </p>

            <div className="pma160-hero-meta">
              <span>
                <FiBookOpen /> 9 Detailed Articles
              </span>
              <span>
                <FiCalendar /> Updated: 11 December 2026
              </span>
            </div>

            <div className="pma160-hero-actions">
              <a href="#pma160-articles" className="pma160-primary-btn">
                Explore Articles <FiArrowRight />
              </a>

              <Link to="/mock" className="pma160-secondary-btn">
                Practise Mock Tests
              </Link>
            </div>

            {/* EXPECTED ANNOUNCEMENT */}
            <div className="pma160-intake-notice">
              <FiCalendar />
              <div>
                <strong>
                  PMA Long Course 160 – Expected Announcement
                </strong>
                <p>
                  PMA Long Course 160 is expected to be announced
                  around March 2027. Candidates should start
                  preparing now and keep their educational
                  documents ready.
                </p>
                <small>
                  Expected timeline based on previous recruitment
                  cycles. The official announcement and registration
                  dates will be published by Pakistan Army.
                </small>
              </div>
            </div>
          </div>
        </section>

        {/* IMPORTANT ANNOUNCEMENT */}
        <section className="pma160-container pma160-status-section">
          <div className="pma160-status-card">
            <span className="pma160-status-icon">
              <FiCheckCircle />
            </span>

            <div>
              <h2>Class 12 Students Can Prepare to Apply</h2>
              <p>
                Students who have passed HSSC Part-I with at least
                60% marks and are currently studying in Class 12
                can apply through the Hope Certificate route,
                subject to the applicable recruitment instructions.
                The certificate must be issued by the Head of
                the educational institution.
              </p>
              <a
                href="https://joinpakarmy.gov.pk/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Official Recruitment Portal <FiExternalLink />
              </a>
            </div>
          </div>
        </section>

        {/* QUICK TOPICS */}
        <section className="pma160-container pma160-overview">
          <div className="pma160-section-heading">
            <span>YOUR PMA 160 RESOURCE CENTER</span>
            <h2>Explore PMA 160 Topics</h2>
            <p>
              Select any topic below to open its detailed article.
              The page will automatically scroll to the selected
              article. Only one article remains expanded at a time.
            </p>
          </div>

          <div className="pma160-topic-grid">
            {articles.map((article) => (
              <button
                type="button"
                key={article.id}
                className={`pma160-topic-card ${
                  openArticle === article.id ? "active" : ""
                }`}
                onClick={() => handleTopicClick(article.id)}
                aria-label={`Read ${article.title}`}
              >
                <span className="pma160-topic-icon">
                  {article.icon}
                </span>

                <span className="pma160-topic-number">
                  {article.number}
                </span>

                <strong>{article.title}</strong>

                <span className="pma160-topic-arrow">
                  <FiArrowRight />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ARTICLES ACCORDION */}
        <section
          className="pma160-container pma160-articles"
          id="pma160-articles"
        >
          <div className="pma160-section-heading">
            <span>PMA LONG COURSE 160 ARTICLES</span>
            <h2>Complete PMA 160 Information</h2>
            <p>
              Select an article heading to expand its content.
              Opening another article automatically closes
              the previous one.
            </p>
          </div>

          <div className="pma160-accordion">
            {articles.map((article) => {
              const isOpen = openArticle === article.id;
              const panelId = `pma160-panel-${article.id}`;

              return (
                <article
                  id={`pma160-article-${article.id}`}
                  className={`pma160-accordion-item ${
                    isOpen ? "open" : ""
                  }`}
                  key={article.id}
                >
                  <h2 className="pma160-accordion-heading">
                    <button
                      type="button"
                      className="pma160-accordion-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleArticle(article.id)}
                    >
                      <span className="pma160-accordion-icon">
                        {article.icon}
                      </span>

                      <span className="pma160-accordion-title">
                        <span className="pma160-accordion-number">
                          ARTICLE {article.number}
                        </span>
                        <strong>{article.title}</strong>
                        <small>{article.subtitle}</small>
                      </span>

                      <span className="pma160-accordion-chevron">
                        <FiChevronDown />
                      </span>
                    </button>
                  </h2>

                  <div
                    id={panelId}
                    className="pma160-accordion-panel"
                    hidden={!isOpen}
                  >
                    <div className="pma160-article-body">
                      {article.content}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* PREPARATION CTA */}
        <section className="pma160-container pma160-final-cta">
          <div className="pma160-cta-card">
            <span>PREPARE WITH EXAMITICS</span>
            <h2>Start Preparing for PMA Long Course 160 Today</h2>
            <p>
              Build your preparation with verbal intelligence,
              non-verbal reasoning and academic mock tests.
              Practise regularly, review your performance and
              improve your weaker areas.
            </p>

            <div className="pma160-cta-actions">
              <Link to="/mock" className="pma160-primary-btn">
                Start PMA Mock Tests <FiArrowRight />
              </Link>

              <Link
                to="/pma-lc-initial-procedure"
                className="pma160-secondary-btn"
              >
                Read Initial Test Procedure
              </Link>
            </div>
          </div>
        </section>

        {/* DISCLAIMER */}
        <section className="pma160-container pma160-disclaimer">
          <p>
            <strong>Disclaimer:</strong> EXAMITICS is an independent
            educational and exam-preparation platform. It is not
            affiliated with or endorsed by the Pakistan Army.
            The expected announcement period is an estimate, not
            an official registration date. Candidates should
            follow official Pakistan Army recruitment instructions
            for application dates, eligibility and final selection.
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PMA160Guide;
