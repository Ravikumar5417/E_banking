import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

export default function Otp() {
  const [email, setEmail] = useState(
    localStorage.getItem("pending_user_email") || ""
  );

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/api/v1/auth/verify-otp", {
        email,
        otp: Number(otp),
      });

      toast.success("OTP verified successfully 🎉", {
        theme: "dark",
      });

      localStorage.removeItem("pending_user_email");

      navigate("/login");
    } catch {
      toast.error("Invalid OTP", {
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  }

  async function resendOtp() {
    try {
      await api.patch(`/api/v1/auth/resend-otp/${email}`);

      toast.success("OTP resent successfully 📩", {
        theme: "dark",
      });
    } catch {
      toast.error("Failed to resend OTP", {
        theme: "dark",
      });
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
          borderRadius: "50%",
          background: "rgba(255,255,255,0.08)",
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
          borderRadius: "50%",
          background: "rgba(255,255,255,0.06)",
          bottom: "-100px",
          right: "-100px",
          filter: "blur(10px)",
        }}
      ></div>

      {/* OTP CARD */}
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
          <div className="display-4 mb-3">🔐</div>

          <h2 className="fw-bold mb-2">
            OTP Verification
          </h2>

          <p
            style={{
              opacity: "0.75",
              lineHeight: "1.7",
            }}
          >
            Enter the One-Time Password sent to your registered
            email address to securely verify your account.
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
              onChange={(e) => setEmail(e.target.value)}
              readOnly
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
                borderRadius: "14px",
                color: "white",
                backdropFilter: "blur(8px)",
              }}
            />
          </div>

          {/* OTP */}
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Enter OTP
            </label>

            <input
              type="text"
              className="form-control py-3 text-center"
              placeholder="Enter 4-digit OTP"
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
                backdropFilter: "blur(8px)",
              }}
            />
          </div>

          {/* VERIFY BUTTON */}
          <button
            type="submit"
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
                Verifying...
              </>
            ) : (
              "Verify OTP"
            )}
          </button>

          {/* RESEND BUTTON */}
          <button
            type="button"
            className="btn w-100 fw-semibold py-3 mt-3"
            onClick={resendOtp}
            style={{
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "14px",
              color: "#bfdbfe",
            }}
          >
            📩 Resend OTP
          </button>
        </form>

        {/* INFO SECTION */}
        <div
          className="mt-4 p-3"
          style={{
            background: "rgba(255,255,255,0.06)",
            borderRadius: "16px",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div className="d-flex align-items-start gap-3">
            <div className="fs-3">🛡️</div>

            <div>
              <h6 className="fw-bold mb-1">
                Secure Verification
              </h6>

              <small style={{ opacity: "0.75" }}>
                OTP verification helps protect your banking account
                from unauthorized access and improves security.
              </small>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="text-center mt-4">
          <small style={{ opacity: "0.6" }}>
            © 2026 eBanking OTP Verification Portal
          </small>
        </div>
      </div>
    </div>
  );
}