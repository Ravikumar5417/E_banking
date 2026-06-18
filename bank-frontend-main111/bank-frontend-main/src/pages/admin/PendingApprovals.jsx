import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

export default function PendingApprovals() {
  const [pending, setPending] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadPending();
  }, []);

  async function loadPending() {
    setLoading(true);

    try {
      const res = await api.get("/api/v1/admin/banks/pending");

      const arr = Array.isArray(res.data) ? res.data : [];

      setPending(arr);
    } catch (err) {
      console.log(err);
      setPending([]);
    } finally {
      setLoading(false);
    }
  }

  async function approve(accountNumber) {
    try {
      await api.patch("/api/v1/admin/approve/saving", {
        accountNumber,
      });

      toast.success("Account Approved Successfully 🎉", {
        theme: "dark",
      });

      loadPending();
    } catch {
      toast.error("Approval Failed");
    }
  }

  const empty = pending.length === 0;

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
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div className="container-fluid">
          <button
            className="btn fw-semibold px-4 py-2"
            onClick={() => navigate("/admin/dashboard")}
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "white",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: "12px",
            }}
          >
            ⬅ Back
          </button>

          <span
            className="navbar-brand fw-bold fs-4"
            style={{ color: "white" }}
          >
            🏦 Pending Approvals
          </span>

          <div
            className="px-3 py-2"
            style={{
              background: "rgba(255,255,255,0.1)",
              borderRadius: "12px",
              color: "white",
            }}
          >
            Total Requests : {pending.length}
          </div>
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
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
          }}
        >
          <h1 className="display-5 fw-bold mb-3">
            Account Verification Center 🔐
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
            “Every approved account represents trust, security,
            and a step toward smarter digital banking experiences.”
          </p>
        </div>

        {/* QUOTE CARDS */}
        <div className="row g-4 mb-5">
          <div className="col-md-4">
            <div
              className="h-100 p-4 text-white"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="fs-1 mb-3">🛡️</div>

              <h4 className="fw-bold mb-3">
                Secure Approval
              </h4>

              <p style={{ opacity: "0.8", lineHeight: "1.8" }}>
                Banking approvals must be secure, transparent,
                and carefully verified for customer safety.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="h-100 p-4 text-white"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="fs-1 mb-3">🏦</div>

              <h4 className="fw-bold mb-3">
                Trusted Banking
              </h4>

              <p style={{ opacity: "0.8", lineHeight: "1.8" }}>
                Modern banking grows stronger through trust,
                efficient systems, and reliable customer service.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div
              className="h-100 p-4 text-white"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="fs-1 mb-3">⚡</div>

              <h4 className="fw-bold mb-3">
                Faster Verification
              </h4>

              <p style={{ opacity: "0.8", lineHeight: "1.8" }}>
                Streamlined approval systems help customers
                access banking services without unnecessary delays.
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

            <h5>Loading Pending Requests...</h5>
          </div>
        ) : empty ? (
          /* EMPTY STATE */
          <div
            className="text-center text-white p-5"
            style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: "30px",
              backdropFilter: "blur(10px)",
            }}
          >
            <div className="display-1 mb-3">🎉</div>

            <h2 className="fw-bold mb-3">
              No Pending Accounts
            </h2>

            <p style={{ opacity: "0.8", fontSize: "18px" }}>
              All bank account requests have been reviewed and approved.
            </p>
          </div>
        ) : (
          /* ACCOUNT CARDS */
          <div className="row g-4">
            {pending.map((acc) => (
              <div className="col-lg-6" key={acc.accountNumber}>
                <div
                  className="p-4 text-white h-100"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    borderRadius: "28px",
                    backdropFilter: "blur(12px)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
                    transition: "0.3s",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(-6px)";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform =
                      "translateY(0px)";
                  }}
                >
                  {/* TOP */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <h4
                        className="fw-bold mb-1"
                        style={{ color: "#bfdbfe" }}
                      >
                        #{acc.accountNumber}
                      </h4>

                      <small style={{ opacity: "0.7" }}>
                        Savings Account Request
                      </small>
                    </div>

                    <div
                      className="px-3 py-2"
                      style={{
                        background: "rgba(59,130,246,0.2)",
                        borderRadius: "12px",
                      }}
                    >
                      Pending
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div className="row">
                    <div className="col-6 mb-3">
                      <small style={{ opacity: "0.7" }}>
                        Full Name
                      </small>

                      <h6>{acc.fullName}</h6>
                    </div>

                    <div className="col-6 mb-3">
                      <small style={{ opacity: "0.7" }}>
                        PAN Number
                      </small>

                      <h6>{acc.panNumber}</h6>
                    </div>

                    <div className="col-12 mb-3">
                      <small style={{ opacity: "0.7" }}>
                        Address
                      </small>

                      <h6>{acc.address}</h6>
                    </div>

                    <div className="col-6 mb-3">
                      <small style={{ opacity: "0.7" }}>
                        Aadhaar Number
                      </small>

                      <h6>{acc.aadharNumber}</h6>
                    </div>

                    <div className="col-6 mb-3">
                      <small style={{ opacity: "0.7" }}>
                        IFSC Code
                      </small>

                      <h6>{acc.ifscCode}</h6>
                    </div>

                    <div className="col-12 mb-4">
                      <small style={{ opacity: "0.7" }}>
                        Branch
                      </small>

                      <h6>{acc.branch}</h6>
                    </div>
                  </div>

                  {/* BUTTON */}
                  <button
                    className="btn w-100 fw-bold py-3"
                    onClick={() => approve(acc.accountNumber)}
                    style={{
                      background:
                        "linear-gradient(135deg, #22c55e, #16a34a)",
                      border: "none",
                      color: "white",
                      borderRadius: "14px",
                      fontSize: "16px",
                      boxShadow:
                        "0 4px 15px rgba(34,197,94,0.3)",
                    }}
                  >
                    ✅ Approve Account
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* FOOTER */}
        <div className="text-center mt-5 pt-4">
          <h5
            style={{
              color: "rgba(255,255,255,0.75)",
              fontStyle: "italic",
              lineHeight: "1.8",
            }}
          >
            “Digital banking succeeds through trust, verification,
            and secure customer onboarding.”
          </h5>

          <p
            className="mt-3"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            © 2026 eBanking Approval Management System
          </p>
        </div>
      </div>
    </div>
  );
}