import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

export default function Transactions() {
  const { accountNumber } = useParams();

  const navigate = useNavigate();

  const searchParams = new URLSearchParams(
    location.search
  );

  const email = searchParams.get("email");

  const [list, setList] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  async function loadTransactions() {
    setLoading(true);

    try {
      const res = await api.get(
        `/api/v1/admin/transactions/${accountNumber}`
      );

      setList(
        Array.isArray(res.data)
          ? res.data
          : []
      );
    } catch {
      setList([]);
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
              navigate(`/admin/user/${email}`)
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
            📜 Transactions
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
            Banking Transactions Overview 💳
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
            “Every financial transaction tells a
            story of trust, security, and digital
            banking innovation.”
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
                Secure Transactions
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                All banking transactions are securely
                encrypted and monitored for safe
                financial operations.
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
                Track account activity and transaction
                flow efficiently through digital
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
                Real-Time Access
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Access transaction history instantly
                for smarter financial management and
                administration.
              </p>
            </div>
          </div>
        </div>

        {/* ACCOUNT HEADER */}
        <div
          className="text-center text-white mb-5 p-4"
          style={{
            background: "rgba(255,255,255,0.08)",
            borderRadius: "24px",
            backdropFilter: "blur(10px)",
          }}
        >
          <h3 className="fw-bold">
            Account #{accountNumber}
          </h3>

          <p style={{ opacity: "0.75" }}>
            Transaction Activity & Financial Records
          </p>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="text-center text-white py-5">
            <div
              className="spinner-border text-light mb-3"
              role="status"
            ></div>

            <h5>Loading Transactions...</h5>
          </div>
        ) : list.length === 0 ? (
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
              No Transactions Found
            </h3>

            <p style={{ opacity: "0.8" }}>
              No financial transaction records are
              available for this account.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {list.map((tx, i) => (
              <div
                className="col-lg-6"
                key={i}
              >
                <div
                  className="p-4 text-white h-100"
                  style={{
                    background:
                      "rgba(255,255,255,0.08)",
                    borderRadius: "28px",
                    backdropFilter:
                      "blur(12px)",
                    border:
                      "1px solid rgba(255,255,255,0.1)",
                    boxShadow:
                      tx.type === "CREDIT"
                        ? "0 8px 32px rgba(34,197,94,0.2)"
                        : "0 8px 32px rgba(239,68,68,0.2)",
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
                  {/* HEADER */}
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                      <h4
                        className="fw-bold"
                        style={{
                          color:
                            tx.type === "CREDIT"
                              ? "#86efac"
                              : "#fca5a5",
                        }}
                      >
                        {tx.type === "CREDIT"
                          ? "⬇ CREDIT"
                          : "⬆ DEBIT"}
                      </h4>

                      <small
                        style={{
                          opacity: "0.7",
                        }}
                      >
                        Financial Transaction
                      </small>
                    </div>

                    <div
                      className="px-3 py-2"
                      style={{
                        background:
                          tx.type === "CREDIT"
                            ? "rgba(34,197,94,0.15)"
                            : "rgba(239,68,68,0.15)",
                        borderRadius:
                          "12px",
                      }}
                    >
                      ₹ {tx.amount}
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div className="row">
                    <div className="col-6 mb-3">
                      <small
                        style={{
                          opacity: "0.7",
                        }}
                      >
                        Before Balance
                      </small>

                      <h6>
                        ₹
                        {
                          tx.balanceBeforeTransaction
                        }
                      </h6>
                    </div>

                    <div className="col-6 mb-3">
                      <small
                        style={{
                          opacity: "0.7",
                        }}
                      >
                        After Balance
                      </small>

                      <h6>
                        ₹
                        {
                          tx.balanceAfterTransaction
                        }
                      </h6>
                    </div>

                    <div className="col-12 mb-3">
                      <small
                        style={{
                          opacity: "0.7",
                        }}
                      >
                        Transaction ID
                      </small>

                      <h6>
                        {tx.payment_id ||
                          "N/A"}
                      </h6>
                    </div>

                    <div className="col-12">
                      <small
                        style={{
                          opacity: "0.7",
                        }}
                      >
                        Transaction Date
                      </small>

                      <h6>
                        {tx.timestamp ||
                        tx.createdTime
                          ? new Date(
                              tx.timestamp ||
                                tx.createdTime
                            ).toLocaleString()
                          : "Not Available"}
                      </h6>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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
            “Transparent financial systems build
            trust, reliability, and smarter banking
            experiences.”
          </h5>

          <p
            className="mt-3"
            style={{
              color:
                "rgba(255,255,255,0.5)",
            }}
          >
            © 2026 eBanking Transactions Portal
          </p>
        </div>
      </div>
    </div>
  );
}