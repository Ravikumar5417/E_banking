import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function ResetPassword() {
  const [email] = useState(
    localStorage.getItem("reset_email") || ""
  );

  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await api.patch("/api/v1/auth/reset-password", {
        email,
        otp: Number(otp),
        password,
      });

      toast.success("Password Reset Successful 🎉", {
        theme: "dark",
      });

      localStorage.removeItem("reset_email");

      navigate("/login");
    } catch {
      toast.error("Failed to Reset Password", {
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
      {/* BACKGROUND EFFECTS */}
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

      {/* RESET CARD */}
      <div
        className="p-5 text-white position-relative"
        style={{
          width: "100%",
          maxWidth: "520px",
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
          <div className="display-4 mb-3">🔒</div>

          <h2 className="fw-bold mb-2">
            Reset Your Password
          </h2>

          <p
            style={{
              opacity: "0.75",
              lineHeight: "1.7",
            }}
          >
            Securely create a new password to regain access to
            your banking account.
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={submit}>
          {/* EMAIL */}
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Registered Email
            </label>

            <input
              type="email"
              className="form-control py-3"
              value={email}
              readOnly
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "14px",
                color: "white",
              }}
            />
          </div>

          {/* OTP */}
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Verification OTP
            </label>

            <input
              type="text"
              className="form-control py-3 text-center"
              placeholder="Enter OTP"
              value={otp}
              maxLength={4}
              onChange={(e) =>
                setOtp(e.target.value.replace(/\D/g, ""))
              }
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "14px",
                color: "white",
                fontSize: "22px",
                letterSpacing: "8px",
                fontWeight: "bold",
              }}
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <label className="form-label fw-semibold">
              New Password
            </label>

            <div className="position-relative">
              <input
                type={
                  showPassword ? "text" : "password"
                }
                className="form-control py-3 pe-5"
                placeholder="Enter new password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                style={{
                  background:
                    "rgba(255,255,255,0.1)",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "14px",
                  color: "white",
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

          {/* BUTTON */}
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
                Resetting...
              </>
            ) : (
              "Reset Password"
            )}
          </button>
        </form>

        {/* SECURITY INFO */}
        <div
          className="mt-4 p-4"
          style={{
            background: "rgba(255,255,255,0.06)",
            borderRadius: "18px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="d-flex align-items-start gap-3">
            <div className="fs-3">🛡️</div>

            <div>
              <h6 className="fw-bold mb-2">
                Secure Password Recovery
              </h6>

              <small style={{ opacity: "0.75" }}>
                Always use a strong password with uppercase,
                lowercase, numbers, and special characters for
                better account security.
              </small>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="text-center mt-4">
          <small style={{ opacity: "0.6" }}>
            © 2026 eBanking Password Recovery Portal
          </small>
        </div>
      </div>
    </div>
  );
}