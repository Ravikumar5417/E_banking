import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    setLoading(true);

    try {
      const res = await api.get(
        "/api/v1/admin/users"
      );

      const arr = Array.isArray(res.data)
        ? res.data
        : [];

      setUsers(arr);
    } catch (err) {
      console.log("ERROR USERS:", err);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  }

  function openBankAccount(email) {
    navigate(`/admin/user/${email}`);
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
              navigate("/admin/dashboard")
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
            👥 All Users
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
            Registered Banking Users 🏦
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
            “Efficient banking administration begins
            with secure user management and seamless
            account monitoring.”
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
                Secure Management
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Manage registered users securely with
                encrypted and protected banking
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
              <div className="fs-1 mb-3">⚡</div>

              <h4 className="fw-bold mb-3">
                Fast Access
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Quickly view and manage user bank
                account information with instant
                access tools.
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
              <div className="fs-1 mb-3">📊</div>

              <h4 className="fw-bold mb-3">
                Smart Monitoring
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Monitor banking users and improve
                administrative control with digital
                banking solutions.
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

            <h5>Loading Users...</h5>
          </div>
        ) : users.length === 0 ? (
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
              No Users Found
            </h3>

            <p style={{ opacity: "0.8" }}>
              Registered users will appear here once
              accounts are created.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {users.map((user) => (
              <div
                className="col-lg-6"
                key={user.email}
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
                      "0 8px 32px rgba(0,0,0,0.2)",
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
                  {/* USER HEADER */}
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <div
                      className="d-flex justify-content-center align-items-center"
                      style={{
                        width: "65px",
                        height: "65px",
                        borderRadius: "50%",
                        background:
                          "linear-gradient(135deg, #3b82f6, #2563eb)",
                        fontSize: "26px",
                        fontWeight: "bold",
                      }}
                    >
                      {user.name
                        ?.charAt(0)
                        ?.toUpperCase()}
                    </div>

                    <div>
                      <h4 className="fw-bold mb-1">
                        {user.name}
                      </h4>

                      <small
                        style={{
                          opacity: "0.7",
                        }}
                      >
                        Banking User
                      </small>
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div
                    className="p-3 mb-4"
                    style={{
                      background:
                        "rgba(255,255,255,0.05)",
                      borderRadius: "18px",
                    }}
                  >
                    <p
                      className="mb-3"
                      style={{ opacity: "0.85" }}
                    >
                      <strong>Email:</strong>{" "}
                      {user.email}
                    </p>

                    <p
                      className="mb-3"
                      style={{ opacity: "0.85" }}
                    >
                      <strong>Mobile:</strong>{" "}
                      {user.mobile}
                    </p>

                    <p
                      className="mb-0"
                      style={{ opacity: "0.85" }}
                    >
                      <strong>Role:</strong>{" "}
                      {user.role}
                    </p>
                  </div>

                  {/* BUTTON */}
                  <button
                    className="btn w-100 fw-bold py-3"
                    onClick={() =>
                      openBankAccount(
                        user.email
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
                    View Bank Account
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
              color:
                "rgba(255,255,255,0.75)",
              fontStyle: "italic",
              lineHeight: "1.8",
            }}
          >
            “Efficient banking systems create secure
            and reliable customer experiences.”
          </h5>

          <p
            className="mt-3"
            style={{
              color:
                "rgba(255,255,255,0.5)",
            }}
          >
            © 2026 eBanking User Management Portal
          </p>
        </div>
      </div>
    </div>
  );
}