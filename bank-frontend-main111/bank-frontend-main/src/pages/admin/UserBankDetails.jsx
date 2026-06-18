import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

export default function UserBankDetails() {
  const { email } = useParams();

  const navigate = useNavigate();

  const [account, setAccount] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAccount();
  }, []);

  async function loadAccount() {
    setLoading(true);

    try {
      const res = await api.get(
        `/api/v1/admin/bank/${email}`
      );

      const data =
        res.data && res.data.data
          ? res.data.data
          : res.data;

      setAccount(data);
    } catch (err) {
      console.log("ERROR:", err);
      setAccount(null);
    } finally {
      setLoading(false);
    }
  }

  async function toggleBlock() {
    try {
      const id = account.accountNumber;

      if (account.blocked) {
        await api.patch(
          `/api/v1/admin/unblock/${id}`
        );

        toast.success(
          "Account Unblocked 🎉",
          {
            theme: "dark",
          }
        );
      } else {
        await api.patch(
          `/api/v1/admin/block/${id}`
        );

        toast.success("Account Blocked ❌", {
          theme: "dark",
        });
      }

      loadAccount();
    } catch {
      toast.error("Action Failed!", {
        theme: "dark",
      });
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
              navigate("/admin/users")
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
            🏦 Bank Account Details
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
            User Banking Overview 💳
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
            “Smart banking administration requires
            secure account monitoring and efficient
            financial management.”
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
                Secure Accounts
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Monitor and manage banking accounts
                securely using protected administrative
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
                Financial Monitoring
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Track balances, account activity, and
                banking operations efficiently.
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
                Quick Administration
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Access transactions and manage user
                account status instantly.
              </p>
            </div>
          </div>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="text-center text-white py-5">
            <div
              className="spinner-border text-light mb-3"
              role="status"
            ></div>

            <h5>Loading Account Details...</h5>
          </div>
        ) : !account ? (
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
            <div className="display-1 mb-3">
              📭
            </div>

            <h3 className="fw-bold mb-3">
              No Bank Account Found
            </h3>

            <p style={{ opacity: "0.8" }}>
              The selected user has not created a
              banking account yet.
            </p>
          </div>
        ) : (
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
                Account Information
              </h2>

              <p style={{ opacity: "0.75" }}>
                Detailed banking account overview.
              </p>
            </div>

            {/* ACCOUNT DETAILS */}
            <div className="row g-4">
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
                    Available Balance
                  </small>

                  <h4
                    className="fw-bold mt-2"
                    style={{
                      color: "#86efac",
                    }}
                  >
                    ₹ {account.balance}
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
                    IFSC Code
                  </small>

                  <h4 className="fw-bold mt-2">
                    {account.ifscCode}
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
                    Branch
                  </small>

                  <h4 className="fw-bold mt-2">
                    {account.branch}
                  </h4>
                </div>
              </div>
            </div>

            {/* STATUS */}
            <div
              className="text-center p-4 mt-5"
              style={{
                background:
                  account.blocked
                    ? "rgba(239,68,68,0.15)"
                    : account.active
                    ? "rgba(34,197,94,0.15)"
                    : "rgba(245,158,11,0.15)",
                borderRadius: "20px",
                border: `1px solid ${
                  account.blocked
                    ? "rgba(239,68,68,0.2)"
                    : account.active
                    ? "rgba(34,197,94,0.2)"
                    : "rgba(245,158,11,0.2)"
                }`,
              }}
            >
              <h4 className="fw-bold">
                {account.active ? (
                  account.blocked ? (
                    <span
                      style={{
                        color: "#fca5a5",
                      }}
                    >
                      ❌ Account Blocked
                    </span>
                  ) : (
                    <span
                      style={{
                        color: "#86efac",
                      }}
                    >
                      ✅ Account Active
                    </span>
                  )
                ) : (
                  <span
                    style={{
                      color: "#fcd34d",
                    }}
                  >
                    ⏳ Pending Approval
                  </span>
                )}
              </h4>
            </div>

            {/* ACTION BUTTONS */}
            <div className="row g-4 mt-4">
              <div className="col-md-6">
                <button
                  className="btn w-100 fw-bold py-3"
                  onClick={() =>
                    navigate(
                      `/admin/transactions/${account.accountNumber}?email=${email}`
                    )
                  }
                  style={{
                    background:
                      "linear-gradient(135deg, #22c55e, #16a34a)",
                    border: "none",
                    borderRadius: "16px",
                    color: "white",
                    fontSize: "16px",
                    boxShadow:
                      "0 4px 15px rgba(34,197,94,0.3)",
                  }}
                >
                  📜 View Transactions
                </button>
              </div>

              <div className="col-md-6">
                <button
                  className="btn w-100 fw-bold py-3"
                  onClick={toggleBlock}
                  style={{
                    background:
                      account.blocked
                        ? "linear-gradient(135deg, #3b82f6, #2563eb)"
                        : "linear-gradient(135deg, #ef4444, #dc2626)",
                    border: "none",
                    borderRadius: "16px",
                    color: "white",
                    fontSize: "16px",
                    boxShadow:
                      account.blocked
                        ? "0 4px 15px rgba(59,130,246,0.3)"
                        : "0 4px 15px rgba(239,68,68,0.3)",
                  }}
                >
                  {account.blocked
                    ? "🔓 Unblock Account"
                    : "🔒 Block Account"}
                </button>
              </div>
            </div>

            {/* SECURITY INFO */}
            <div
              className="mt-5 p-4"
              style={{
                background:
                  "rgba(255,255,255,0.05)",
                borderRadius: "18px",
              }}
            >
              <div className="d-flex align-items-start gap-3">
                <div className="fs-3">🛡️</div>

                <div>
                  <h6 className="fw-bold mb-1">
                    Administrative Control
                  </h6>

                  <small style={{ opacity: "0.75" }}>
                    Use account management tools
                    responsibly to ensure secure and
                    trusted banking operations.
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
            “Efficient banking administration builds
            trust, security, and reliable financial
            systems.”
          </h5>

          <p
            className="mt-3"
            style={{
              color:
                "rgba(255,255,255,0.5)",
            }}
          >
            © 2026 eBanking Admin Control Portal
          </p>
        </div>
      </div>
    </div>
  );
}