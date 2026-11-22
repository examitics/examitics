import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiLock } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const MockTable = ({ examCode }) => {
  const { user, isPremium } = useAuth();
  const navigate = useNavigate();

  const handlePremiumClick = (path) => {
    if (!user || !isPremium) {
      navigate("/premium", {
        state: {
          from: path,
        },
      });
      return;
    }

    navigate(path);
  };
  return (
    <div className="mock-table-wrapper">
      <table className="mock-table">
        <thead>
          <tr>
            <th>Verbal</th>

            <th>Non-Verbal</th>

            <th>Academics</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>
              <Link to="/mock/verbal/set1" className="mock-table-btn">
                Verbal Mock 1
              </Link>
            </td>

            <td>
              <Link to="/mock/nonverbal/set1" className="mock-table-btn">
                Non-Verbal Mock 1
              </Link>
            </td>

            <td>
              <Link to="/mock/academic/set1" className="mock-table-btn">
                Academic Mock 1
              </Link>
            </td>
          </tr>

          <tr>
            <td>
              {/* <Link
                to="/mock/verbal/set2"
                className="mock-table-btn"
              >
                Verbal Mock 2
              </Link> */}
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/verbal/set2")}
              >
                {/* <FiLock /> */}
                <span>Verbal Mock 2</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/nonverbal/set2")}
              >
                <span>Non-Verbal Mock 2</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              {/* <Link to="/mock/academic/set2" className="mock-table-btn">
                Academic Mock 2
              </Link> */}
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/academic/set2")}
              >
                {/* <FiLock /> */}
                <span>Academic Mock 2</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>
          </tr>

          <tr>
            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/verbal/set3")}
              >
                <span>Verbal Mock 3</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/nonverbal/set3")}
              >
                <span>Non-Verbal Mock 3</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              {/* <Link to="/mock/academic/set3" className="mock-table-btn">
                Academic Mock 3
              </Link> */}
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/academic/set3")}
              >
                {/* <FiLock /> */}
                <span>Academic Mock 3</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>
          </tr>

          <tr>
            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/verbal/set4")}
              >
                <span>Verbal Mock 4</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/nonverbal/set4")}
              >
                <span>Non-Verbal Mock 4</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              {/* <Link to="/mock/academic/set3" className="mock-table-btn">
                Academic Mock 3
              </Link> */}
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/academic/set4")}
              >
                {/* <FiLock /> */}
                <span>Academic Mock 4</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>
          </tr>

          <tr>
            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/verbal/set5")}
              >
                <span>Verbal Mock 5</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/nonverbal/set5")}
              >
                <span>Non-Verbal Mock 5</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/academic/set5")}
              >
                <span>Academic Mock 5</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>
          </tr>
          <tr>
            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/verbal/set6")}
              >
                <span>Verbal Mock 6</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/nonverbal/set6")}
              >
                <span>Non-Verbal Mock 6</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>

            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/academic/set6")}
              >
                <span>Academic Mock 6</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>
          </tr>
          <tr>
            <td>
              {/* Keep empty for now */}
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                // onClick={() => handlePremiumClick("/mock/academic/set7")}
              >
                <span>Comming Soon</span>
                {/* <span className="mock-premium-diamond">◆</span> */}
                {/* {!isPremium && (
        <span className="mock-premium-label">PREMIUM</span>
      )} */}
              </button>
            </td>

            <td>
              <button
    type="button"
    className="mock-table-btn mock-premium-btn"
    onClick={() => handlePremiumClick("/mock/nonverbal/set7")}
  >
    <span>Non-Verbal Mock 7</span>
    <span className="mock-premium-diamond">◆</span>
    {!isPremium && (
      <span className="mock-premium-label">PREMIUM</span>
    )}
  </button>
            </td>

            <td>
              <button
                type="button"
                className="mock-table-btn mock-premium-btn"
                onClick={() => handlePremiumClick("/mock/academic/set7")}
              >
                <span>Academic Mock 7</span>
                <span className="mock-premium-diamond">◆</span>
                {!isPremium && (
                  <span className="mock-premium-label">PREMIUM</span>
                )}
              </button>
            </td>
          </tr>

{/* ==========================================
    PMA ACADEMIC MOCK TEST 8
========================================== */}
<tr>
  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <button
      type="button"
      className="mock-table-btn mock-premium-btn"
      onClick={() => handlePremiumClick("/mock/academic/set8")}
    >
      <span>Academic Mock 8</span>
      <span className="mock-premium-diamond">◆</span>
      {!isPremium && (
        <span className="mock-premium-label">PREMIUM</span>
      )}
    </button>
  </td>
</tr>

{/* ==========================================
    PMA ACADEMIC MOCK TEST 9
========================================== */}
<tr>
  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <button
      type="button"
      className="mock-table-btn mock-premium-btn"
      onClick={() => handlePremiumClick("/mock/academic/set9")}
    >
      <span>Academic Mock 9</span>
      <span className="mock-premium-diamond">◆</span>
      {!isPremium && (
        <span className="mock-premium-label">PREMIUM</span>
      )}
    </button>
  </td>
</tr>

{/* ==========================================
    PMA ACADEMIC MOCK TEST 10
========================================== */}
<tr>
  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <button
      type="button"
      className="mock-table-btn mock-premium-btn"
      onClick={() => handlePremiumClick("/mock/academic/set10")}
    >
      <span>Academic Mock 10</span>
      <span className="mock-premium-diamond">◆</span>
      {!isPremium && (
        <span className="mock-premium-label">PREMIUM</span>
      )}
    </button>
  </td>
</tr>

{/* ==========================================
    PMA ACADEMIC MOCK TEST 11
========================================== */}

<tr>
  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <button
      type="button"
      className="mock-table-btn mock-premium-btn"
      onClick={() => handlePremiumClick("/mock/academic/set11")}
    >
      <span>Academic Mock 11</span>
      <span className="mock-premium-diamond">◆</span>
      {!isPremium && (
        <span className="mock-premium-label">PREMIUM</span>
      )}
    </button>
  </td>
</tr>

{/* ==========================================
    PMA ACADEMIC MOCK TEST 12
========================================== */}

<tr>
  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <button
      type="button"
      className="mock-table-btn mock-premium-btn"
      onClick={() => handlePremiumClick("/mock/academic/set12")}
    >
      <span>Academic Mock 12</span>
      <span className="mock-premium-diamond">◆</span>
      {!isPremium && (
        <span className="mock-premium-label">PREMIUM</span>
      )}
    </button>
  </td>
</tr>

{/* ==========================================
    PMA ACADEMIC MOCK TEST 13
========================================== */}

<tr>
  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <button
      type="button"
      className="mock-table-btn mock-premium-btn"
      onClick={() => handlePremiumClick("/mock/academic/set13")}
    >
      <span>Academic Mock 13</span>
      <span className="mock-premium-diamond">◆</span>
      {!isPremium && (
        <span className="mock-premium-label">PREMIUM</span>
      )}
    </button>
  </td>
</tr>

{/* ==========================================
    PMA ACADEMIC MOCK TEST 14
========================================== */}

<tr>
  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <span className="mock-table-btn">Coming Soon</span>
  </td>

  <td>
    <button
      type="button"
      className="mock-table-btn mock-premium-btn"
      onClick={() => handlePremiumClick("/mock/academic/set14")}
    >
      <span>Academic Mock 14</span>
      <span className="mock-premium-diamond">◆</span>
      {!isPremium && (
        <span className="mock-premium-label">PREMIUM</span>
      )}
    </button>
  </td>
</tr>


        </tbody>
      </table>
    </div>
  );
};

export default MockTable;
