// import React from "react";

import { Routes, Route, useLocation } from "react-router-dom";

import Home from "./pages/home";
import Exams from "./pages/exams";
import MockTest from "./pages/mocktest";
import Result from "./pages/result";
import MOCK from "./pages/mock";
import ISSBa from "./pages/issb-1";
import OPI from "./pages/opi";
import OPITest from "./pages/opi-test";
import SCTPage from "./pages/sct";
import SCTTest from "./pages/sct-test";
import MAT from "./pages/mat";
import WAT from "./pages/wat";
import WATTest from "./pages/wat-test";
import TATPage from "./pages/tat";
import TATTest from "./pages/tat-test";
import SRT from "./pages/SRT";
import OPIResult from "./pages/opiresult";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import PmaInitialTestProcedure from "./pages/PmaInitialTestProcedure";
import PMA160Guide from "./pages/PMA160Guide";
import PafInitialTestProcedure from "./pages/PafInitialTestProcedure";
import ISSBGuide from "./pages/IssbGuide";
import QuickMath from "./pages/QuickMath/QuickMath";
import QuickMathSetup from "./pages/QuickMath/QuickMathSetup";
import QuickMathPractice from "./pages/QuickMath/QuickMathPractice";
import QuickMathResult from "./pages/QuickMath/QuickMathResult";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Review from "./pages/Review";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/profile";
import ProtectedRoute from "./components/auth/ProtectedRoute";
// import AuthTestPage from "./pages/AuthTestPage";
import ProfileTest from "./components/auth/ProfileTest";
import Premium from "./pages/Premium";
import NotesHub from "./pages/NotesHub";
import More from "./pages/more";
import AgeCalculator from "./pages/age-calculator";
import BMICalculator from "./pages/bmi-calculator";
import UnitConverter from "./pages/unit-converter";
import GPACalculator from "./pages/gpa-calculator";
import PercentageCalculator from "./pages/percentage-calculator";

import PremiumRoute from "./components/auth/PremiumRoute";
import PremiumTest from "./pages/PremiumTest";
import PremiumPlans from "./pages/PremiumPlans";

import KnowledgeHub from "./pages/KnowledgeHub";
// import NotesHub from "./pages/NotesHub";
import MotorwaysOfPakistan from "./pages/knowledge/general-knowledge/MotorwaysOfPakistan";
import NationalHighwaysOfPakistan from "./pages/knowledge/general-knowledge/NationalHighwaysOfPakistan";
import RiversOfPakistan from "./pages/knowledge/general-knowledge/RiversOfPakistan";
import DamsOfPakistan from "./pages/knowledge/general-knowledge/DamsOfPakistan";
import LakesOfPakistan from "./pages/knowledge/general-knowledge/LakesOfPakistan";
import MountainsOfPakistan from "./pages/knowledge/general-knowledge/MountainsOfPakistan";
import DesertsOfPakistan from "./pages/knowledge/general-knowledge/DesertsOfPakistan";
import NationalParksOfPakistan from "./pages/knowledge/general-knowledge/NationalParksOfPakistan";
import CountriesAndCapitals from "./pages/knowledge/general-knowledge/CountriesAndCapitals";
import WorldCurrencies from "./pages/knowledge/general-knowledge/WorldCurrencies";

import PakistanCurrentAffairs from "./pages/knowledge/current-affairs/PakistanCurrentAffairs";
import InternationalCurrentAffairs from "./pages/knowledge/current-affairs/InternationalCurrentAffairs";
import SportsCurrentAffairs from "./pages/knowledge/current-affairs/SportsCurrentAffairs";

import Synonyms from "./pages/notes/Synonyms";
import Antonyms from "./pages/notes/Antonyms";
import Analogies from "./pages/notes/Analogies";
import CodingDecoding from "./pages/notes/CodingDecoding";
import Vocabulary from "./pages/notes/Vocabulary";
import SeriesCompletion from "./pages/notes/SeriesCompletion";
import DaysDates from "./pages/notes/DaysAndDates";
import DirectionSense from "./pages/notes/DirectionSense";
import Classification from "./pages/notes/Classification";
import BloodRelations from "./pages/notes/BloodRelations";
import JumbledWordsLetters from "./pages/notes/JumbledWords";
import CommonSenseGeneralLogic from "./pages/notes/GeneralLogic";
import Series from "./pages/notes/Series";
import CurrentAffairsPakistan from "./pages/notes/CurrentAffairsPakistan";
import Mathematics from "./pages/notes/Mathematics";
import English from "./pages/notes/English";
import Physics from "./pages/notes/Physics";
import Biology from "./pages/notes/Biology";
import Chemistry from "./pages/notes/chemistry";

import GeneralKnowledge from "./pages/notes/GeneralKnowledge";
import GlobalCurrentAffairs from "./pages/notes/GlobalCurrentAffairs";
import PakistanAffairs from "./pages/notes/PakistanAffairs";

import ScrollToTop from "./components/common/ScrollToTop";
// import FloatingFeedback from "./components/common/FloatingFeedback";
import { usePageTracking } from "./analytics/usePageTracking";

import SecurityProtection from "./components/SecurityProtection";
import SecurityToast from "./components/SecurityToast";

import Admin from "./pages/Admin";
import AdminRoute from "./components/auth/AdminRoute";
import AnnouncementBar from "./components/layout/AnnouncementBar";
import "./styles/globals.css";
import DefenceDayOfferPopup from "./components/DefenceDayOfferPopup";
// import AuthTest from "./components/AuthTest";

import ISSBPsychAssessments from "./pages/ISSBPsychAssessments";
import ISSBPsychBiodata from "./pages/ISSBPsychBiodata";
import ISSBPsychInstructions from "./pages/ISSBPsychInstructions";
import ISSBPsychWAT from "./pages/ISSBPsychWAT";
import ISSBPsychSCT from "./pages/ISSBPsychSCT";
import ISSBPsychTAT from "./pages/ISSBPsychTAT";
import ISSBPsychSRT from "./pages/ISSBPsychSRT";
import ISSBPsychSelfDescription from "./pages/ISSBPsychSelfDescription";
import ISSBPsychOPI from "./pages/ISSBPsychOPI";

// function App() {
//   usePageTracking();
function App() {
  usePageTracking();

  const location = useLocation();

  const announcementPages = [
    "/",
    "/mock",
    "/mock/pma-lc",
    "/pma-long-course-160",
    "/pma-lc-initial-procedure",
    "/notes",
    "/premium/plans",
    "/premium"

  ];

  const showAnnouncement = announcementPages.includes(location.pathname);
  return (
    <>
      {/* <AuthTest /> */}
      {/* <SecurityToast /> */}
      {/* <AnnouncementBar /> */}
      {showAnnouncement && <AnnouncementBar />}
      <SecurityProtection />

      <ScrollToTop />

      <Routes>
        {/* HOME PAGE */}
        <Route path="/" element={<Home />} />
        <Route path="/notes/verbal/synonyms" element={<Synonyms />} />
        <Route path="/notes/verbal/antonyms" element={<Antonyms />} />
        <Route path="/notes/verbal/analogies" element={<Analogies />} />
        <Route
          path="/notes/verbal/coding-decoding"
          element={<CodingDecoding />}
        />
        <Route path="/notes/verbal/vocabulary" element={<Vocabulary />} />
        <Route
          path="/notes/verbal/series-completion"
          element={<SeriesCompletion />}
        />
        <Route path="/notes/verbal/days-dates" element={<DaysDates />} />
        <Route
          path="/notes/verbal/direction-sense"
          element={<DirectionSense />}
        />
        <Route
          path="/notes/verbal/classification"
          element={<Classification />}
        />
        <Route
          path="/notes/verbal/blood-relations"
          element={<BloodRelations />}
        />
        <Route
          path="/notes/verbal/jumbled-words-letters"
          element={<JumbledWordsLetters />}
        />
        <Route
          path="/notes/verbal/common-sense-general-logic"
          element={<CommonSenseGeneralLogic />}
        />
        <Route path="/notes/non-verbal/series" element={<Series />} />
        <Route
          path="/notes/current-affairs/pakistan"
          element={<CurrentAffairsPakistan />}
        />
        <Route path="/notes/academics/mathematics" element={<Mathematics />} />

        <Route path="/notes/academics/english" element={<English />} />
        <Route path="/notes/academics/physics" element={<Physics />} />
        <Route path="/notes/academics/biology" element={<Biology />} />
        <Route path="/notes/academics/chemistry" element={<Chemistry />} />
        <Route
          path="/notes/academics/general-knowledge"
          element={<GeneralKnowledge />}
        />
        <Route
          path="/notes/academics/global-current-affairs"
          element={<GlobalCurrentAffairs />}
        />
        <Route
          path="/notes/academics/pakistan-affairs"
          element={<PakistanAffairs />}
        />
        {/* AUTH PAGES */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/login" element={<Login />} />
        <Route path="/review" element={<Review />} />
        {/* PREMIUM PAGE */}
        <Route path="/premium" element={<Premium />} />
        <Route path="/premium/plans" element={<PremiumPlans />} />

        {/* PREMIUM TEST PAGE */}
        <Route
          path="/premium-test"
          element={
            <PremiumRoute>
              <PremiumTest />
            </PremiumRoute>
          }
        />

        {/* ADMIN PAGE */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          }
        />

        {/* PROTECTED TEST ROUTE */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile-test" element={<ProfileTest />} />
          <Route path="/profile" element={<Profile />} />
          <Route
            path="/profile/issb-psych-tests"
            element={<ISSBPsychAssessments />}
          />
          <Route
            path="/profile/issb-psych-biodata"
            element={<ISSBPsychBiodata />}
          />
          <Route
            path="/profile/issb-psych-assessment/:assessmentNumber/instructions"
            element={<ISSBPsychInstructions />}
          />
          <Route
            path="/profile/issb-psych-assessment/:assessmentNumber/wat"
            element={<ISSBPsychWAT />}
          />
          <Route
            path="/profile/issb-psych-assessment/:assessmentNumber/sct"
            element={<ISSBPsychSCT />}
          />
          <Route
            path="/profile/issb-psych-assessment/:assessmentNumber/tat"
            element={<ISSBPsychTAT />}
          />
          <Route
            path="/profile/issb-psych-assessment/:assessmentNumber/srt"
            element={<ISSBPsychSRT />}
          />
          <Route
            path="/profile/issb-psych-assessment/:assessmentNumber/self-description"
            element={<ISSBPsychSelfDescription />}
          />
          <Route
            path="/profile/issb-psych-assessment/:assessmentNumber/opi"
            element={<ISSBPsychOPI />}
          />
          {/* <Route
      path="/auth-test"
      element={<AuthTestPage />}
    /> */}
        </Route>

        {/* EXAMS PAGE */}
        <Route path="/exams" element={<Exams />} />

        {/* MOCK TEST PAGE */}

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 2
========================================== */}

        <Route
          path="/mock/academic/set2"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set2" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 3
========================================== */}

        <Route
          path="/mock/academic/set3"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set3" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/academic/set4"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set4" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 5
========================================== */}

        <Route
          path="/mock/academic/set5"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set5" />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 6
========================================== */}

        <Route
          path="/mock/academic/set6"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set6" />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 7
========================================== */}

        <Route
          path="/mock/academic/set7"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set7" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 8
========================================== */}

        <Route
          path="/mock/academic/set8"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set8" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 9
========================================== */}

        <Route
          path="/mock/academic/set9"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set9" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 10
========================================== */}

        <Route
          path="/mock/academic/set10"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set10" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 11
========================================== */}

        <Route
          path="/mock/academic/set11"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set11" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 12
========================================== */}

        <Route
          path="/mock/academic/set12"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set12" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 13
========================================== */}

        <Route
          path="/mock/academic/set13"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set13" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA ACADEMIC MOCK TEST 14
========================================== */}

        <Route
          path="/mock/academic/set14"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="academic" setId="set14" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA VERBAL MOCK TEST 2
========================================== */}

        <Route
          path="/mock/verbal/set2"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="verbal" setId="set2" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
PREMIUM PMA VERBAL MOCK TEST 3
========================================== */}

        <Route
          path="/mock/verbal/set3"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="verbal" setId="set3" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
PREMIUM PMA VERBAL MOCK TEST 4
========================================== */}

        <Route
          path="/mock/verbal/set4"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="verbal" setId="set4" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA VERBAL MOCK TEST 5
========================================== */}

        <Route
          path="/mock/verbal/set5"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="verbal" setId="set5" />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM PMA VERBAL MOCK TEST 6
========================================== */}

        <Route
          path="/mock/verbal/set6"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="verbal" setId="set6" />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM PMA NON-VERBAL MOCK TEST 2
========================================== */}

        <Route
          path="/mock/nonverbal/set2"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="nonverbal" setId="set2" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA NON-VERBAL MOCK TEST 3
========================================== */}

        <Route
          path="/mock/nonverbal/set3"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="nonverbal" setId="set3" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA NON-VERBAL MOCK TEST 4
========================================== */}

        <Route
          path="/mock/nonverbal/set4"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="nonverbal" setId="set4" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PMA NON-VERBAL MOCK TEST 5
========================================== */}

        <Route
          path="/mock/nonverbal/set5"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="nonverbal" setId="set5" />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM PMA NON-VERBAL MOCK TEST 6
========================================== */}

        <Route
          path="/mock/nonverbal/set6"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="nonverbal" setId="set6" />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM PMA NON-VERBAL MOCK TEST 7
========================================== */}

        <Route
          path="/mock/nonverbal/set7"
          element={
            <PremiumRoute>
              <MockTest exam="pma-lc" category="nonverbal" setId="set7" />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM AFNS ACADEMIC MOCK TEST 2
========================================== */}

        <Route
          path="/mock/afns/academic/set2"
          element={
            <PremiumRoute>
              <MockTest exam="afns" category="academic" setId="set2" />
            </PremiumRoute>
          }
        />
        <Route
          path="/mock/afns/academic/set3"
          element={
            <PremiumRoute>
              <MockTest exam="afns" category="academic" setId="set3" />
            </PremiumRoute>
          }
        />
        <Route
          path="/mock/afns/academic/set4"
          element={
            <PremiumRoute>
              <MockTest exam="afns" category="academic" setId="set4" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/afns/academic/set5"
          element={
            <PremiumRoute>
              <MockTest exam="afns" category="academic" setId="set5" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/afns/academic/set6"
          element={
            <PremiumRoute>
              <MockTest exam="afns" category="academic" setId="set6" />
            </PremiumRoute>
          }
        />
        <Route
          path="/mock/afns/academic/set7"
          element={
            <PremiumRoute>
              <MockTest exam="afns" category="academic" setId="set7" />
            </PremiumRoute>
          }
        />

        {/* PAF PREMIUM INTELLIGENCE MOCK TEST 2 */}
        <Route
          path="/mock/intelligence/intelligence-set2"
          element={
            <PremiumRoute>
              <MockTest
                exam="paf"
                category="intelligence"
                setId="intelligence-set2"
              />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/intelligence/intelligence-set3"
          element={
            <PremiumRoute>
              <MockTest
                exam="paf"
                category="intelligence"
                setId="intelligence-set3"
              />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM PAF INTELLIGENCE MOCK TEST 4
========================================== */}

        <Route
          path="/mock/intelligence/intelligence-set4"
          element={
            <PremiumRoute>
              <MockTest
                exam="paf"
                category="intelligence"
                setId="intelligence-set4"
              />
            </PremiumRoute>
          }
        />

        {/* PREMIUM PAF INTELLIGENCE MOCK TEST 5 */}
        <Route
          path="/mock/intelligence/intelligence-set5"
          element={
            <PremiumRoute>
              <MockTest
                exam="paf"
                category="intelligence"
                setId="intelligence-set5"
              />
            </PremiumRoute>
          }
        />
        {/* PREMIUM PAF INTELLIGENCE MOCK TEST 6 */}
        <Route
          path="/mock/intelligence/intelligence-set6"
          element={
            <PremiumRoute>
              <MockTest
                exam="paf"
                category="intelligence"
                setId="intelligence-set6"
              />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM PAF ENGLISH MOCK TEST 2
========================================== */}

        <Route
          path="/mock/english/set2"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="english" setId="set2" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM PAF ENGLISH MOCK TEST 3
========================================== */}

        <Route
          path="/mock/english/set3"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="english" setId="set3" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/physics/set2"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="physics" setId="set2" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/physics/set3"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="physics" setId="set3" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/physics/set4"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="physics" setId="set4" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/physics/set5"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="physics" setId="set5" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/physics/set6"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="physics" setId="set6" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/physics/set7"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="physics" setId="set7" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/math/set2"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="math" setId="set2" />
            </PremiumRoute>
          }
        />

        <Route
          path="/mock/math/set3"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="math" setId="set3" />
            </PremiumRoute>
          }
        />

        {/* PREMIUM PAF MATH MOCK TEST 4 */}
        <Route
          path="/mock/math/set4"
          element={
            <PremiumRoute>
              <MockTest exam="paf" category="math" setId="set4" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM NAVY ACADEMIC MOCK TEST 2
========================================== */}

        <Route
          path="/mock/navy/academic/set2"
          element={
            <PremiumRoute>
              <MockTest exam="navy" category="academic" setId="set2" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM NAVY ACADEMIC MOCK TEST 3
========================================== */}

        <Route
          path="/mock/navy/academic/set3"
          element={
            <PremiumRoute>
              <MockTest exam="navy" category="academic" setId="set3" />
            </PremiumRoute>
          }
        />
        {/* ==========================================
    PREMIUM NAVY ACADEMIC MOCK TEST 4
========================================== */}
        <Route
          path="/mock/navy/academic/set4"
          element={
            <PremiumRoute>
              <MockTest exam="navy" category="academic" setId="set4" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM NAVY ACADEMIC MOCK TEST 5
========================================== */}
        <Route
          path="/mock/navy/academic/set5"
          element={
            <PremiumRoute>
              <MockTest exam="navy" category="academic" setId="set5" />
            </PremiumRoute>
          }
        />

        {/* ==========================================
    PREMIUM NAVY ACADEMIC MOCK TEST 6
========================================== */}
        <Route
          path="/mock/navy/academic/set6"
          element={
            <PremiumRoute>
              <MockTest exam="navy" category="academic" setId="set6" />
            </PremiumRoute>
          }
        />

        {/* PAKISTAN NAVY MOCK TESTS */}
        <Route
          path="/mock/navy/:category/:setId"
          element={<MockTest exam="navy" />}
        />
        {/* FREE MOCK TESTS */}
        <Route path="/mock/:category/:setId" element={<MockTest />} />

        {/* RESULT PAGE */}
        <Route path="/result" element={<Result />} />

        {/* MOCK PAGE */}
        <Route path="/mock" element={<MOCK />} />
        <Route path="/mock/:exam" element={<MOCK />} />

        {/* NOTES HUB PAGE */}
        <Route path="/notes" element={<NotesHub />} />

        {/* ISSB-1 PAGE */}
        <Route path="/issb-1" element={<ISSBa />} />

        <Route path="/more" element={<More />} />
        <Route path="/more/age-calculator" element={<AgeCalculator />} />
        <Route path="/more/bmi-calculator" element={<BMICalculator />} />
        <Route path="/more/unit-converter" element={<UnitConverter />} />
        <Route path="/more/gpa-calculator" element={<GPACalculator />} />
        <Route
          path="/more/percentage-calculator"
          element={<PercentageCalculator />}
        />
        {/* QUICK MATH PAGE */}
        <Route path="/quick-math" element={<QuickMath />} />
        <Route path="/quick-math/setup" element={<QuickMathSetup />} />
        <Route path="/quick-math/practice" element={<QuickMathPractice />} />
        <Route path="/quick-math/result" element={<QuickMathResult />} />
        {/* OPI PAGE */}
        <Route path="/opi" element={<OPI />} />
        {/* INTERACTIVE OPI PRACTICE TEST */}
        <Route path="/opi-test" element={<OPITest />} />
        <Route path="/sct" element={<SCTPage />} />
        <Route path="/sct-test" element={<SCTTest />} />
        {/* MAT INFORMATIONAL LANDING PAGE */}
        <Route path="/mat" element={<MAT />} />
        {/* WAT INFORMATIONAL LANDING PAGE */}
        <Route path="/wat" element={<WAT />} />

        {/* INTERACTIVE WAT PRACTICE */}
        <Route path="/wat-test" element={<WATTest />} />
        {/* TAT INFORMATION / SEO LANDING PAGE */}
        <Route path="/tat" element={<TATPage />} />

        {/* TAT PRACTICE TEST */}
        <Route path="/tat-test" element={<TATTest />} />
        {/* OPI RESULT PAGE */}
        <Route path="/opi-result" element={<OPIResult />} />
        {/* SRT PRACTICE PAGE */}
        <Route path="/srt" element={<SRT />} />
        {/* PRIVACY POLICY PAGE */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />

        {/* TERMS & CONDITIONS PAGE */}
        <Route path="/terms-conditions" element={<TermsConditions />} />

        {/* PmaInitialTestProcedure.jsx */}
        <Route
          path="/pma-lc-initial-procedure"
          element={<PmaInitialTestProcedure />}
        />
        {/* PMA LONG COURSE 160 RESOURCE HUB */}
        <Route path="/pma-long-course-160" element={<PMA160Guide />} />

        {/* PAF Initial Test Procedure.jsx */}
        <Route
          path="/paf-initial-test-procedure"
          element={<PafInitialTestProcedure />}
        />

        {/* ISSB Comprehencive Guide  */}
        <Route path="/issbguide" element={<ISSBGuide />} />

        {/* =================================
        Knowledge Hub 
        ================================= */}
        <Route path="/knowledgehub" element={<KnowledgeHub />} />

        {/* =================================
        Notes Hub
        ================================= */}
        {/* <Route path="/notes" element={<NotesHub />} /> */}

        {/* ===============================
         general-Knowledge topics pages 
         =============================== */}
        <Route
          path="/knowledge/general-knowledge/motorways-of-pakistan"
          element={<MotorwaysOfPakistan />}
        />
        <Route
          path="/knowledge/general-knowledge/national-highways-of-pakistan"
          element={<NationalHighwaysOfPakistan />}
        />
        <Route
          path="/knowledge/general-knowledge/rivers-of-pakistan"
          element={<RiversOfPakistan />}
        />
        <Route
          path="/knowledge/general-knowledge/dams-of-pakistan"
          element={<DamsOfPakistan />}
        />
        <Route
          path="/knowledge/general-knowledge/lakes-of-pakistan"
          element={<LakesOfPakistan />}
        />
        <Route
          path="/knowledge/general-knowledge/mountains-of-pakistan"
          element={<MountainsOfPakistan />}
        />
        <Route
          path="/knowledge/general-knowledge/deserts-of-pakistan"
          element={<DesertsOfPakistan />}
        />
        <Route
          path="/knowledge/general-knowledge/national-parks-of-pakistan"
          element={<NationalParksOfPakistan />}
        />
        <Route
          path="/knowledge/general-knowledge/countries-and-capitals"
          element={<CountriesAndCapitals />}
        />
        <Route
          path="/knowledge/general-knowledge/world-currencies"
          element={<WorldCurrencies />}
        />

        {/* ===============================
         current- affairs topics pages 
         =============================== */}
        <Route
          path="/knowledge/current-affairs/pakistan-current-affairs"
          element={<PakistanCurrentAffairs />}
        />
        <Route
          path="/knowledge/current-affairs/international-current-affairs"
          element={<InternationalCurrentAffairs />}
        />
        <Route
          path="/knowledge/current-affairs/sports-current-affairs"
          element={<SportsCurrentAffairs />}
        />
        {/* Add more routes for other exams as needed */}
      </Routes>
      {/* <FloatingFeedback /> */}
      <DefenceDayOfferPopup />
    </>
  );
}

export default App;
