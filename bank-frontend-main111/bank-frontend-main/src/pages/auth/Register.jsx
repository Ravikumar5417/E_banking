import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    dob: "",
    password: "",
    role: "USER",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  function setField(field, value) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  async function submit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/api/v1/auth/register", form);

      localStorage.setItem(
        "pending_user_email",
        form.email
      );

      toast.success(
        "Registration successful! Please verify your OTP 🎉"
      );

      navigate("/otp");
    } catch {
      toast.error("Registration Failed", {
        theme: "dark",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="min-vh-100 d-flex justify-content-center align-items-center position-relative overflow-hidden py-5"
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

      {/* REGISTER CARD */}
      <div
        className="p-5 text-white position-relative"
        style={{
          width: "100%",
          maxWidth: "750px",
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
            Create Your Account
          </h2>

          <p
            style={{
              opacity: "0.75",
              lineHeight: "1.7",
            }}
          >
            Join our secure digital banking platform and manage
            your finances with confidence and convenience.
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={submit}>
          <div className="row">
            {/* NAME */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold">
                Full Name
              </label>

              <input
                type="text"
                className="form-control py-3"
                placeholder="Enter full name"
                value={form.name}
                onChange={(e) =>
                  setField("name", e.target.value)
                }
                required
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "14px",
                  color: "white",
                }}
              />
            </div>

            {/* EMAIL */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold">
                Email Address
              </label>

              <input
                type="email"
                className="form-control py-3"
                placeholder="Enter email address"
                value={form.email}
                onChange={(e) =>
                  setField("email", e.target.value)
                }
                required
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "14px",
                  color: "white",
                }}
              />
            </div>

            {/* MOBILE */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold">
                Mobile Number
              </label>

              <input
                type="text"
                className="form-control py-3"
                placeholder="Enter mobile number"
                value={form.mobile}
                onChange={(e) =>
                  setField("mobile", e.target.value)
                }
                required
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "14px",
                  color: "white",
                }}
              />
            </div>

            {/* DOB */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold">
                Date of Birth
              </label>

              <input
  type="text"
  className="form-control py-3"
  placeholder="DD-MM-YYYY"
  value={form.dob}
  maxLength={10}
  onChange={(e) => {
    let value = e.target.value.replace(/\D/g, "");

    if (value.length > 2 && value.length <= 4) {
      value =
        value.slice(0, 2) +
        "-" +
        value.slice(2);
    } else if (value.length > 4) {
      value =
        value.slice(0, 2) +
        "-" +
        value.slice(2, 4) +
        "-" +
        value.slice(4, 8);
    }

    setField("dob", value);
  }}
  required
  style={{
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "14px",
    color: "white",
  }}
/>
            </div>

            {/* PASSWORD */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold">
                Password
              </label>

              <div className="position-relative">
                <input
                  type={
                    showPassword ? "text" : "password"
                  }
                  className="form-control py-3 pe-5"
                  placeholder="Create strong password"
                  value={form.password}
                  onChange={(e) =>
                    setField("password", e.target.value)
                  }
                  required
                  style={{
                    background: "rgba(255,255,255,0.1)",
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

            {/* ROLE */}
            <div className="col-md-6 mb-4">
              <label className="form-label fw-semibold">
                Account Role
              </label>

              <select
                className="form-control py-3"
                value={form.role}
                onChange={(e) =>
                  setField("role", e.target.value)
                }
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border:
                    "1px solid rgba(255,255,255,0.15)",
                  borderRadius: "14px",
                  color: "white",
                }}
              >
                <option
                  value="USER"
                  style={{ color: "black" }}
                >
                  User
                </option>

                <option
                  value="ADMIN"
                  style={{ color: "black" }}
                >
                  Admin
                </option>
              </select>
            </div>
          </div>

          {/* REGISTER BUTTON */}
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
                Please wait...
              </>
            ) : (
              "Create Account"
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
            <div className="fs-3">🔒</div>

            <div>
              <h6 className="fw-bold mb-2">
                Secure Registration
              </h6>

              <small style={{ opacity: "0.75" }}>
                Your personal information is securely encrypted
                and protected using advanced banking security
                protocols.
              </small>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="text-center mt-4">
          <small style={{ opacity: "0.6" }}>
            © 2026 eBanking Registration Portal
          </small>
        </div>
      </div>
    </div>
  );
}