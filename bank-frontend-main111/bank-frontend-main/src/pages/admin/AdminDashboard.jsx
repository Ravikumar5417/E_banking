import { useNavigate } from "react-router-dom";
import { logout } from "../../services/auth";
import { toast } from "react-toastify";

export default function AdminDashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    toast.success("Logout Success", { theme: "dark" });
    navigate("/login");
  }

  const cardStyle = {
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "24px",
    padding: "30px",
    color: "white",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
    height: "100%",
  };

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
          <span
            className="navbar-brand fw-bold fs-4"
            style={{ color: "#ffffff" }}
          >
            🏦 eBank Admin
          </span>

          <div className="d-flex align-items-center gap-3">
            <div
              className="d-flex align-items-center gap-2 px-3 py-2"
              style={{
                background: "rgba(255,255,255,0.1)",
                borderRadius: "14px",
                color: "white",
              }}
            >
              <span>🛡️</span>
              <span className="fw-semibold">Administrator</span>
            </div>

            <button
              className="btn px-4 py-2 fw-semibold"
              onClick={handleLogout}
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                borderRadius: "12px",
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="container py-5">
        {/* Welcome Section */}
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
          <h1 className="display-4 fw-bold mb-3">
            Welcome Back, Administrator 👋
          </h1>

          <p
            className="mx-auto"
            style={{
              maxWidth: "800px",
              opacity: "0.8",
              fontSize: "18px",
              lineHeight: "1.8",
            }}
          >
            “Banking is not just about money. It is about trust, security,
            and building a better financial future for every customer.”
          </p>
        </div>

        {/* QUOTES SECTION */}
        <div className="row g-4 mb-5">
          {/* Quote 1 */}
          <div className="col-md-4">
            <div
              className="h-100 p-4 text-white"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
                transition: "0.3s",
              }}
            >
              <div className="fs-1 mb-3">💳</div>

              <h4 className="fw-bold mb-3">
                Secure Banking
              </h4>

              <p style={{ opacity: "0.8", lineHeight: "1.8" }}>
                “Security is the foundation of modern banking. Every
                transaction should inspire confidence and trust.”
              </p>
            </div>
          </div>

          {/* Quote 2 */}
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
              <div className="fs-1 mb-3">📈</div>

              <h4 className="fw-bold mb-3">
                Financial Growth
              </h4>

              <p style={{ opacity: "0.8", lineHeight: "1.8" }}>
                “Great banking systems empower people to save smarter,
                invest better, and grow financially stronger.”
              </p>
            </div>
          </div>

          {/* Quote 3 */}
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
                Trusted Service
              </h4>

              <p style={{ opacity: "0.8", lineHeight: "1.8" }}>
                “A successful bank is built on customer trust,
                transparency, and reliable financial services.”
              </p>
            </div>
          </div>
        </div>

        {/* ACTION CARDS */}
        <div className="row justify-content-center g-4">
          {/* Pending Approvals */}
          <div className="col-md-5">
            <div
              style={cardStyle}
              onClick={() => navigate("/admin/pending")}
              onMouseOver={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-8px) scale(1.02)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0px) scale(1)";
              }}
            >
              <div className="mb-3 fs-1">📋</div>

              <h3 className="fw-bold mb-3">
                Pending Approvals
              </h3>

              <p style={{ opacity: "0.8", lineHeight: "1.7" }}>
                Review and approve new customer account applications
                securely and efficiently.
              </p>

              <button
                className="btn mt-3 px-4 py-2"
                style={{
                  background: "#3b82f6",
                  border: "none",
                  borderRadius: "12px",
                  color: "white",
                }}
              >
                Manage Requests →
              </button>
            </div>
          </div>

          {/* All Users */}
          <div className="col-md-5">
            <div
              style={cardStyle}
              onClick={() => navigate("/admin/users")}
              onMouseOver={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-8px) scale(1.02)";
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0px) scale(1)";
              }}
            >
              <div className="mb-3 fs-1">👥</div>

              <h3 className="fw-bold mb-3">
                All Users
              </h3>

              <p style={{ opacity: "0.8", lineHeight: "1.7" }}>
                Access customer information and monitor banking
                activity through the centralized admin system.
              </p>

              <button
                className="btn mt-3 px-4 py-2"
                style={{
                  background: "#06b6d4",
                  border: "none",
                  borderRadius: "12px",
                  color: "white",
                }}
              >
                View Users →
              </button>
            </div>
          </div>
        </div>

        {/* EXTRA INFO SECTION */}
        <div className="row mt-5 g-4">
          <div className="col-md-6">
            <div
              className="p-4 text-white h-100"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <h4 className="fw-bold mb-3">🔒 Banking Security</h4>

              <p style={{ opacity: "0.8", lineHeight: "1.8" }}>
                Protecting customer accounts and maintaining secure
                transactions are the top priorities of every banking
                system. Modern encryption and authentication help
                ensure safe digital banking experiences.
              </p>
            </div>
          </div>

          <div className="col-md-6">
            <div
              className="p-4 text-white h-100"
              style={{
                background: "rgba(255,255,255,0.08)",
                borderRadius: "24px",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <h4 className="fw-bold mb-3">💡 Digital Innovation</h4>

              <p style={{ opacity: "0.8", lineHeight: "1.8" }}>
                Digital banking platforms simplify transactions,
                improve customer experiences, and enable smarter
                financial management anytime and anywhere.
              </p>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="text-center mt-5 pt-4">
          <h5
            style={{
              color: "rgba(255,255,255,0.75)",
              fontStyle: "italic",
              lineHeight: "1.8",
            }}
          >
            “Modern banking begins with innovation, trust, and secure
            digital experiences.”
          </h5>

          <p
            className="mt-3"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            © 2026 eBanking | Developed by MS
          </p>
        </div>
      </div>
    </div>
  );
}