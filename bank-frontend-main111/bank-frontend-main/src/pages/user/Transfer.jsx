import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

export default function Transfer() {
  const navigate = useNavigate();

  const [toAccountNumber, setToAccount] =
    useState("");

  const [amount, setAmount] = useState("");

  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();

    setLoading(true);

    try {
      await api.post("/api/v1/user/transfer", {
        toAccountNumber,
        amount,
      });

      toast.success(
        "Amount transferred successfully! 🎉",
        {
          theme: "dark",
        }
      );

      navigate("/user/dashboard");
    } catch {
      toast.error("Transfer failed!", {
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
            style={{ color: "white" }}
          >
            💸 Transfer Money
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
            Fast & Secure Money Transfer 💳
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
            “Transfer money instantly with secure
            digital banking technology designed for
            speed, reliability, and safety.”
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
              <div className="fs-1 mb-3">⚡</div>

              <h4 className="fw-bold mb-3">
                Instant Transfers
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Send money instantly between bank
                accounts with real-time transaction
                processing.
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
                Secure Transactions
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Your transactions are encrypted and
                protected with advanced banking
                security protocols.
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
                Smart Banking
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Experience modern digital banking with
                seamless and reliable money transfer
                services.
              </p>
            </div>
          </div>
        </div>

        {/* TRANSFER FORM */}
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
          {/* HEADER */}
          <div className="text-center mb-4">
            <div className="display-5 mb-3">
              💰
            </div>

            <h2 className="fw-bold">
              Transfer Funds
            </h2>

            <p style={{ opacity: "0.75" }}>
              Enter recipient account details and the
              transfer amount securely.
            </p>
          </div>

          {/* FORM */}
          <form onSubmit={submit}>
            {/* ACCOUNT NUMBER */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Recipient Account Number
              </label>

              <input
                className="form-control py-3"
                placeholder="Enter account number"
                value={toAccountNumber}
                onChange={(e) =>
                  setToAccount(e.target.value)
                }
                required
                style={{
                  background:
                    "rgba(255,255,255,0.1)",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "14px",
                  color: "white",
                  fontSize: "16px",
                }}
              />
            </div>

            {/* AMOUNT */}
            <div className="mb-4">
              <label className="form-label fw-semibold">
                Transfer Amount
              </label>

              <div className="position-relative">
                <span
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "18px",
                    transform: "translateY(-50%)",
                    color: "#bfdbfe",
                    fontSize: "20px",
                    fontWeight: "bold",
                  }}
                >
                  ₹
                </span>

                <input
                  type="number"
                  className="form-control py-3 ps-5"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) =>
                    setAmount(e.target.value)
                  }
                  required
                  style={{
                    background:
                      "rgba(255,255,255,0.1)",
                    border:
                      "1px solid rgba(255,255,255,0.15)",
                    borderRadius: "14px",
                    color: "white",
                    fontSize: "18px",
                  }}
                />
              </div>
            </div>

            {/* QUICK AMOUNTS */}
            <div className="mb-4">
              <small
                className="d-block mb-3"
                style={{ opacity: "0.7" }}
              >
                Quick Transfer
              </small>

              <div className="d-flex flex-wrap gap-3">
                {[500, 1000, 2000, 5000].map(
                  (amt) => (
                    <button
                      type="button"
                      key={amt}
                      className="btn"
                      onClick={() =>
                        setAmount(amt)
                      }
                      style={{
                        background:
                          "rgba(255,255,255,0.08)",
                        border:
                          "1px solid rgba(255,255,255,0.1)",
                        color: "white",
                        borderRadius:
                          "12px",
                        padding:
                          "10px 18px",
                      }}
                    >
                      ₹ {amt}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* BUTTON */}
            <button
              className="btn w-100 fw-bold py-3"
              disabled={loading}
              style={{
                background:
                  "linear-gradient(135deg, #f59e0b, #f97316)",
                border: "none",
                borderRadius: "14px",
                color: "white",
                fontSize: "17px",
                boxShadow:
                  "0 4px 15px rgba(249,115,22,0.3)",
              }}
            >
              {loading ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    role="status"
                  ></span>
                  Transferring...
                </>
              ) : (
                "Transfer Money"
              )}
            </button>
          </form>

          {/* SECURITY INFO */}
          <div
            className="mt-4 p-4"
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
                  Safe Banking Experience
                </h6>

                <small style={{ opacity: "0.75" }}>
                  Always verify the recipient account
                  number before confirming your
                  transaction.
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
            “Secure digital transfers power smarter
            financial connectivity.”
          </h5>

          <p
            className="mt-3"
            style={{
              color:
                "rgba(255,255,255,0.5)",
            }}
          >
            © 2026 eBanking Transfer Portal
          </p>
        </div>
      </div>
    </div>
  );
}