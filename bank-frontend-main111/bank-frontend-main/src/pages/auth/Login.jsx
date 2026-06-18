import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";
import { saveAuth } from "../../services/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/api/v1/auth/login", {
        email,
        password,
      });

      const { token, user } = res.data;

      toast.success("Login Successful 🎉", {
        theme: "dark",
      });

      saveAuth(token, user);

      if (user.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    } catch {
      toast.error("Invalid Email or Password", {
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-center position-relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0f172a, #1e3a8a, #2563eb)",
      }}
    >
      {/* BACKGROUND CIRCLES */}
      <div
        style={{
          position: "absolute",
          width: "350px",
          height: "350px",
          background: "rgba(255,255,255,0.08)",
          borderRadius: "50%",
          top: "-100px",
          left: "-100px",
          filter: "blur(10px)",
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "rgba(255,255,255,0.06)",
          borderRadius: "50%",
          bottom: "-100px",
          right: "-100px",
          filter: "blur(10px)",
        }}
      ></div>

      {/* LOGIN CARD */}
      <div
        style={{
  width: "100%",
  maxWidth: "550px",
  background: "rgba(255,255,255,0.08)",
  backdropFilter: "blur(14px)",
  borderRadius: "30px",
  border: "1px solid rgba(255,255,255,0.15)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  zIndex: 2,
}}
      >
        {/* HEADER */}
        <div className="text-center mb-4">
          <div className="display-4 mb-3">🏦</div>

          <h2 className="fw-bold mb-2">
            Welcome Back
          </h2>

          <p
            style={{
              opacity: "0.75",
              lineHeight: "1.7",
            }}
          >
            Securely access your eBanking account and manage your
            finances anytime, anywhere.
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={submit}>
          {/* EMAIL */}
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Email Address
            </label>

            <input
              type="email"
              className="form-control py-3"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "14px",
                color: "white",
                backdropFilter: "blur(8px)",
              }}
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-3">
            <label className="form-label fw-semibold">
              Password
            </label>

            <div className="position-relative">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control py-3 pe-5"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "14px",
                  color: "white",
                  backdropFilter: "blur(8px)",
                }}
              />

              <span
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                style={{
                  position: "absolute",
                  top: "50%",
                  right: "15px",
                  transform: "translateY(-50%)",
                  cursor: "pointer",
                  fontSize: "18px",
                }}
              >
                {showPassword ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          {/* LINKS */}
          <div className="d-flex justify-content-between mb-4">
            <Link
              to="/forgot-password"
              className="text-decoration-none"
              style={{
                color: "#bfdbfe",
                fontWeight: "500",
              }}
            >
              Forgot Password?
            </Link>

            <Link
              to="/register"
              className="text-decoration-none"
              style={{
                color: "#bfdbfe",
                fontWeight: "500",
              }}
            >
              Create Account
            </Link>
          </div>

          {/* LOGIN BUTTON */}
          <button
            className="btn w-100 fw-bold py-3"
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
                Please wait...
              </>
            ) : (
              "Login Securely"
            )}
          </button>
        </form>

        {/* EXTRA SECTION */}
        <div
          className="mt-4 p-3"
          style={{
            background: "rgba(255,255,255,0.06)",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="d-flex align-items-start gap-3">
            <div className="fs-3">🔒</div>

            <div>
              <h6 className="fw-bold mb-1">
                Trusted Digital Banking
              </h6>

              <small style={{ opacity: "0.75" }}>
                Your information is encrypted and securely protected
                using modern banking security standards.
              </small>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="text-center mt-4">
          <small style={{ opacity: "0.6" }}>
            © 2026 eBanking Secure Login Portal
          </small>
        </div>
      </div>
    </div>
  );
}