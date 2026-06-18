import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";
import { getUser, logout } from "../../services/auth";

export default function UserDashboard() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [account, setAccount] = useState(null);

  useEffect(() => {
    loadAccount();
  }, []);

  async function loadAccount() {
    setLoading(true);

    try {
      const res = await api.get(
        "/api/v1/user/account/bank"
      );

      const raw = res.data;

      setAccount(raw || null);
    } catch (err) {
      setAccount(null);
    } finally {
      setLoading(false);
    }
  }

  function handleLogout() {
    logout();

    toast.success("Logged out successfully 👋", {
      theme: "dark",
    });

    navigate("/login");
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
          <span
            className="navbar-brand fw-bold fs-4"
            style={{ color: "white" }}
          >
            🏦 eBanking Dashboard
          </span>

          <button
            className="btn fw-semibold px-4 py-2"
            onClick={handleLogout}
            style={{
              background:
                "linear-gradient(135deg, #ef4444, #dc2626)",
              border: "none",
              borderRadius: "12px",
              color: "white",
            }}
          >
            Logout
          </button>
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
            Welcome Back, {getUser()?.name} 👋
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
            “Modern banking is not just about
            transactions — it’s about security,
            convenience, and financial freedom.”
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
              <div className="fs-1 mb-3">🔒</div>

              <h4 className="fw-bold mb-3">
                Secure Banking
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Your account is protected with secure
                authentication and encrypted digital
                banking systems.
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
              <div className="fs-1 mb-3">⚡</div>

              <h4 className="fw-bold mb-3">
                Instant Banking
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Access balances, transfer money, and
                manage transactions instantly with
                seamless digital banking.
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
                Financial Growth
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Monitor your finances, track
                transactions, and build better
                financial habits every day.
              </p>
            </div>
          </div>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="text-center text-white py-5">
            <div
              className="spinner-border text-light mb-3"
              role="status"
            ></div>

            <h5>Loading Dashboard...</h5>
          </div>
        )}

        {/* NO ACCOUNT */}
        {!loading && !account && (
          <div
            className="text-center text-white p-5 mx-auto"
            style={{
              maxWidth: "700px",
              background:
                "rgba(255,255,255,0.08)",
              borderRadius: "32px",
              backdropFilter: "blur(14px)",
              border:
                "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div className="display-1 mb-3">
              🏦
            </div>

            <h2 className="fw-bold mb-3">
              No Bank Account Found
            </h2>

            <p
              className="mb-4"
              style={{
                opacity: "0.8",
                lineHeight: "1.8",
              }}
            >
              Create your secure digital bank account
              and start managing your finances with
              modern banking features.
            </p>

            <button
              className="btn fw-bold px-5 py-3"
              onClick={() =>
                navigate("/user/create-account")
              }
              style={{
                background:
                  "linear-gradient(135deg, #22c55e, #16a34a)",
                border: "none",
                borderRadius: "14px",
                color: "white",
                fontSize: "17px",
              }}
            >
              Create Bank Account
            </button>
          </div>
        )}

        {/* ACCOUNT DETAILS */}
        {account && (
          <div
            className="p-5 text-white mx-auto"
            style={{
              maxWidth: "850px",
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
            {/* HEADER */}
            <div className="text-center mb-5">
              <div className="display-4 mb-3">
                💳
              </div>

              <h2 className="fw-bold">
                Account Overview
              </h2>

              <p style={{ opacity: "0.75" }}>
                Manage your banking activities
                securely.
              </p>
            </div>

            {/* ACCOUNT INFO */}
            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <div
                  className="p-4 h-100"
                  style={{
                    background:
                      "rgba(255,255,255,0.05)",
                    borderRadius: "20px",
                  }}
                >
                  <small
                    style={{ opacity: "0.7" }}
                  >
                    Account Number
                  </small>

                  <h4 className="fw-bold mt-2">
                    #{account.accountNumber}
                  </h4>
                </div>
              </div>

              <div className="col-md-6">
                <div
                  className="p-4 h-100"
                  style={{
                    background:
                      "rgba(255,255,255,0.05)",
                    borderRadius: "20px",
                  }}
                >
                  <small
                    style={{ opacity: "0.7" }}
                  >
                    Account Status
                  </small>

                  <h4 className="fw-bold mt-2">
                    {account.blocked
                      ? "❌ Blocked"
                      : account.active
                      ? "✅ Active"
                      : "⏳ Pending"}
                  </h4>
                </div>
              </div>
            </div>

            {/* BLOCKED MESSAGE */}
            {account.blocked && (
              <div
                className="text-center p-3 mb-4"
                style={{
                  background:
                    "rgba(239,68,68,0.15)",
                  borderRadius: "16px",
                  border:
                    "1px solid rgba(239,68,68,0.2)",
                }}
              >
                <strong>
                  ⚠️ This account is currently
                  blocked. Banking actions are
                  disabled.
                </strong>
              </div>
            )}

            {/* ACTION BUTTONS */}
            <div className="row g-4 mt-2">
              <div className="col-md-6">
                <button
                  className="btn w-100 fw-bold py-4"
                  disabled={account.blocked}
                  style={{
                    background:
                      "linear-gradient(135deg, #3b82f6, #2563eb)",
                    border: "none",
                    borderRadius: "20px",
                    color: "white",
                    opacity: account.blocked
                      ? 0.5
                      : 1,
                  }}
                  onClick={() =>
                    navigate(
                      "/user/check-balance"
                    )
                  }
                >
                  💰 Check Balance
                </button>
              </div>

              <div className="col-md-6">
                <button
                  className="btn w-100 fw-bold py-4"
                  disabled={account.blocked}
                  style={{
                    background:
                      "linear-gradient(135deg, #22c55e, #16a34a)",
                    border: "none",
                    borderRadius: "20px",
                    color: "white",
                    opacity: account.blocked
                      ? 0.5
                      : 1,
                  }}
                  onClick={() =>
                    navigate("/user/deposit")
                  }
                >
                  💵 Deposit Money
                </button>
              </div>

              <div className="col-md-6">
                <button
                  className="btn w-100 fw-bold py-4"
                  disabled={account.blocked}
                  style={{
                    background:
                      "linear-gradient(135deg, #f59e0b, #f97316)",
                    border: "none",
                    borderRadius: "20px",
                    color: "white",
                    opacity: account.blocked
                      ? 0.5
                      : 1,
                  }}
                  onClick={() =>
                    navigate("/user/transfer")
                  }
                >
                  🔄 Transfer Money
                </button>
              </div>

              <div className="col-md-6">
                <button
                  className="btn w-100 fw-bold py-4"
                  disabled={account.blocked}
                  style={{
                    background:
                      "linear-gradient(135deg, #8b5cf6, #7c3aed)",
                    border: "none",
                    borderRadius: "20px",
                    color: "white",
                    opacity: account.blocked
                      ? 0.5
                      : 1,
                  }}
                  onClick={() =>
                    navigate(
                      "/user/transactions"
                    )
                  }
                >
                  📜 Transactions
                </button>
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
            “Smart banking begins with secure digital
            experiences.”
          </h5>

          <p
            className="mt-3"
            style={{
              color:
                "rgba(255,255,255,0.5)",
            }}
          >
            © 2026 eBanking User Dashboard
          </p>
        </div>
      </div>
    </div>
  );
}