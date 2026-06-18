import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function CheckBalance() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [balance, setBalance] = useState(null);
  const [accountNumber, setAccountNumber] =
    useState(null);

  useEffect(() => {
    loadBalance();
  }, []);

  async function loadBalance() {
    setLoading(true);

    try {
      const res = await api.get(
        "/api/v1/user/bank-balance"
      );

      setBalance(res.data.balance);
      setAccountNumber(res.data.accountNumber);
    } catch (err) {
      console.log("ERROR:", err);
      setBalance(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #0f172a, #1e3a8a, #2563eb)",
      }}
    >
      {/* NAVBAR */}
      <nav
        className="navbar navbar-expand-lg px-4 py-3"
        style={{
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
          borderBottom:
            "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div className="container-fluid">
          <button
            className="btn fw-semibold px-4 py-2"
            onClick={() =>
              navigate("/user/dashboard")
            }
            style={{
              background:
                "rgba(255,255,255,0.12)",
              color: "white",
              border:
                "1px solid rgba(255,255,255,0.2)",
              borderRadius: "12px",
            }}
          >
            ⬅ Back
          </button>

          <span
            className="navbar-brand fw-bold fs-4"
            style={{ color: "white" }}
          >
            💰 Check Balance
          </span>

          <span></span>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="container py-5">
        {/* HERO SECTION */}
        <div
          className="text-center text-white p-5 mb-5"
          style={{
            background: "rgba(255,255,255,0.08)",
            borderRadius: "30px",
            backdropFilter: "blur(12px)",
            border:
              "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.2)",
          }}
        >
          <h1 className="display-5 fw-bold mb-3">
            Welcome to Your Banking Overview 💳
          </h1>

          <p
            className="mx-auto"
            style={{
              maxWidth: "850px",
              opacity: "0.8",
              fontSize: "18px",
              lineHeight: "1.8",
            }}
          >
            “Financial awareness is the first step
            toward financial freedom. Monitor your
            balance securely anytime and anywhere.”
          </p>
        </div>

        {/* INFO CARDS */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div
              className="h-100 p-4 text-white"
              style={{
                background:
                  "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                backdropFilter: "blur(10px)",
                border:
                  "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="fs-1 mb-3">🏦</div>

              <h4 className="fw-bold mb-3">
                Smart Banking
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Access your account information
                securely with modern digital banking
                systems.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="h-100 p-4 text-white"
              style={{
                background:
                  "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                backdropFilter: "blur(10px)",
                border:
                  "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="fs-1 mb-3">📈</div>

              <h4 className="fw-bold mb-3">
                Financial Tracking
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Stay updated with your account balance
                and manage your expenses effectively.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="h-100 p-4 text-white"
              style={{
                background:
                  "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                backdropFilter: "blur(10px)",
                border:
                  "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="fs-1 mb-3">🔒</div>

              <h4 className="fw-bold mb-3">
                Secure Access
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Your account details are encrypted and
                protected with advanced security
                protocols.
              </p>
            </div>
          </div>
        </div>

        {/* BALANCE SECTION */}
        {loading ? (
          <div className="text-center text-white py-5">
            <div
              className="spinner-border text-light mb-3"
              role="status"
            ></div>

            <h5>Loading Account Balance...</h5>
          </div>
        ) : balance === null ? (
          <div
            className="text-center text-white p-5 mx-auto"
            style={{
              maxWidth: "600px",
              background:
                "rgba(255,255,255,0.08)",
              borderRadius: "30px",
              backdropFilter: "blur(10px)",
            }}
          >
            <div className="display-1 mb-3">⚠️</div>

            <h3 className="fw-bold mb-3">
              Unable to Fetch Balance
            </h3>

            <p style={{ opacity: "0.8" }}>
              Please try again later.
            </p>
          </div>
        ) : (
          <div
            className="mx-auto text-white p-5"
            style={{
              maxWidth: "550px",
              background:
                "rgba(255,255,255,0.08)",
              borderRadius: "32px",
              backdropFilter: "blur(14px)",
              border:
                "1px solid rgba(255,255,255,0.1)",
              boxShadow:
                "0 8px 32px rgba(0,0,0,0.25)",
            }}
          >
            {/* ACCOUNT HEADER */}
            <div className="text-center mb-4">
              <div className="display-4 mb-3">
                💳
              </div>

              <h3 className="fw-bold">
                Savings Account
              </h3>

              <p style={{ opacity: "0.7" }}>
                Available Account Balance
              </p>
            </div>

            {/* ACCOUNT NUMBER */}
            <div
              className="p-3 mb-4"
              style={{
                background:
                  "rgba(255,255,255,0.06)",
                borderRadius: "16px",
                border:
                  "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <small style={{ opacity: "0.7" }}>
                Account Number
              </small>

              <h5 className="fw-bold mt-1">
                #{accountNumber}
              </h5>
            </div>

            {/* BALANCE DISPLAY */}
            <div
              className="text-center p-4"
              style={{
                background:
                  "linear-gradient(135deg, rgba(34,197,94,0.2), rgba(16,185,129,0.2))",
                borderRadius: "24px",
                border:
                  "1px solid rgba(34,197,94,0.2)",
              }}
            >
              <small
                style={{
                  opacity: "0.8",
                  letterSpacing: "1px",
                }}
              >
                CURRENT BALANCE
              </small>

              <h1
                className="fw-bold mt-2"
                style={{
                  color: "#86efac",
                  fontSize: "48px",
                }}
              >
                ₹ {balance}
              </h1>
            </div>

            {/* EXTRA INFO */}
            <div
              className="mt-4 p-3"
              style={{
                background:
                  "rgba(255,255,255,0.05)",
                borderRadius: "16px",
              }}
            >
              <div className="d-flex align-items-start gap-3">
                <div className="fs-3">💡</div>

                <div>
                  <h6 className="fw-bold mb-1">
                    Banking Tip
                  </h6>

                  <small
                    style={{ opacity: "0.75" }}
                  >
                    Monitor your balance regularly to
                    improve financial discipline and
                    avoid unnecessary expenses.
                  </small>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className="text-center mt-5 pt-4">
          <h5
            style={{
              color:
                "rgba(255,255,255,0.75)",
              fontStyle: "italic",
              lineHeight: "1.8",
            }}
          >
            “Secure banking empowers smarter financial
            decisions.”
          </h5>

          <p
            className="mt-3"
            style={{
              color:
                "rgba(255,255,255,0.5)",
            }}
          >
            © 2026 eBanking Balance Portal
          </p>
        </div>
      </div>
    </div>
  );
}