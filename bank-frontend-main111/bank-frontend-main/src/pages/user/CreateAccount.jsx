import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

export default function CreateAccount() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [pan, setPan] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();

    setLoading(true);

    try {
      await api.post("/api/v1/user/account/bank", {
        fullName,
        address,
        pan,
        aadhar,
      });

      toast.success(
        "Bank Account Created Successfully 🎉",
        {
          theme: "dark",
        }
      );

      navigate("/user/dashboard");
    } catch (err) {
      toast.error("Failed to Create Account", {
        theme: "dark",
      });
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
            style={{
              color: "white",
              letterSpacing: "1px",
            }}
          >
            🏦 Create Bank Account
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
            Open Your Digital Bank Account 💳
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
            “Modern banking begins with secure
            onboarding, trusted verification, and
            seamless digital experiences.”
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
                Secure Verification
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Your personal details are protected
                using advanced banking security
                standards and encrypted systems.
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
                Quick Processing
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Create your account online within
                minutes and access modern banking
                services instantly.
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
              <div className="fs-1 mb-3">🏦</div>

              <h4 className="fw-bold mb-3">
                Trusted Banking
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Experience secure and reliable digital
                banking with seamless account
                management tools.
              </p>
            </div>
          </div>
        </div>

        {/* FORM CARD */}
        <div
          className="p-5 mx-auto text-white"
          style={{
            maxWidth: "700px",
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
          <div className="text-center mb-4">
            <div className="display-5 mb-3">
              📝
            </div>

            <h2 className="fw-bold">
              Account Details
            </h2>

            <p style={{ opacity: "0.75" }}>
              Fill in your information to create a
              new bank account.
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={submit}>
            {/* FULL NAME */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Full Name
              </label>

              <input
                className="form-control py-3"
                placeholder="Enter full name"
                value={fullName}
                onChange={(e) =>
                  setFullName(e.target.value)
                }
                required
                style={{
                  background:
                    "rgba(255,255,255,0.1)",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "14px",
                  color: "white",
                }}
              />
            </div>

            {/* ADDRESS */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Residential Address
              </label>

              <textarea
                className="form-control py-3"
                rows="4"
                placeholder="Enter full address"
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
                required
                style={{
                  background:
                    "rgba(255,255,255,0.1)",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "14px",
                  color: "white",
                }}
              />
            </div>

            {/* PAN + AADHAR */}
            <div className="row">
              <div className="col-md-6 mb-4">
                <label className="form-label fw-semibold">
                  PAN Number
                </label>

                <input
                  className="form-control py-3"
                  placeholder="ABCDE1234F"
                  value={pan}
                  onChange={(e) =>
                    setPan(
                      e.target.value.toUpperCase()
                    )
                  }
                  required
                  style={{
                    background:
                      "rgba(255,255,255,0.1)",
                    border:
                      "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "14px",
                    color: "white",
                  }}
                />
              </div>

              <div className="col-md-6 mb-4">
                <label className="form-label fw-semibold">
                  Aadhaar Number
                </label>

                <input
                  className="form-control py-3"
                  placeholder="12-digit Aadhaar"
                  value={aadhar}
                  onChange={(e) =>
                    setAadhar(e.target.value)
                  }
                  required
                  style={{
                    background:
                      "rgba(255,255,255,0.1)",
                    border:
                      "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "14px",
                    color: "white",
                  }}
                />
              </div>
            </div>

            {/* BUTTON */}
            <button
              className="btn w-100 fw-bold py-3 mt-2"
              disabled={loading}
              style={{
                background:
                  "linear-gradient(135deg, #22c55e, #16a34a)",
                border: "none",
                borderRadius: "14px",
                color: "white",
                fontSize: "17px",
                boxShadow:
                  "0 4px 15px rgba(34,197,94,0.3)",
              }}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>
                  Creating...
                </>
              ) : (
                "Create Bank Account"
              )}
            </button>
          </form>

          {/* EXTRA INFO */}
          <div
            className="mt-4 p-4"
            style={{
              background:
                "rgba(255,255,255,0.05)",
              borderRadius: "18px",
            }}
          >
            <div className="d-flex align-items-start gap-3">
              <div className="fs-3">💡</div>

              <div>
                <h6 className="fw-bold mb-1">
                  Important Note
                </h6>

                <small style={{ opacity: "0.75" }}>
                  Ensure all details are entered
                  correctly for faster account approval
                  and verification.
                </small>
              </div>
            </div>
          </div>
        </div>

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
            “Secure banking starts with trusted
            identity verification.”
          </h5>

          <p
            className="mt-3"
            style={{
              color:
                "rgba(255,255,255,0.5)",
            }}
          >
            © 2026 eBanking Account Creation Portal
          </p>
        </div>
      </div>
    </div>
  );
}