import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

export default function Deposit() {
  const navigate = useNavigate();

  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  // LOAD RAZORPAY SCRIPT
  function loadRazorpayScript() {
    return new Promise((resolve) => {
      const script = document.createElement("script");

      script.src =
        "https://checkout.razorpay.com/v1/checkout.js";

      script.onload = () => resolve(true);

      script.onerror = () => resolve(false);

      document.body.appendChild(script);
    });
  }

  // START PAYMENT
  async function startPayment(e) {
    e.preventDefault();

    if (!amount || amount <= 0) {
      toast.error("Enter a valid amount!", {
        theme: "dark",
      });

      return;
    }

    setLoading(true);

    try {
      // LOAD SCRIPT
      const scriptLoaded =
        await loadRazorpayScript();

      if (!scriptLoaded) {
        toast.error("Failed to load Razorpay!", {
          theme: "dark",
        });

        setLoading(false);
        return;
      }

      // CREATE ORDER
      const res = await api.patch(
        "/api/v1/user/deposit",
        {
          amount: Number(amount),
        }
      );

      const paymentData =
        res.data.data || res.data;

      if (!paymentData?.orderId) {
        toast.error("Order creation failed!", {
          theme: "dark",
        });

        return;
      }

      // RAZORPAY OPTIONS
      const options = {
        key: paymentData.key,

        amount: paymentData.amount,

        currency: paymentData.currency,

        name: "eBanking",

        description: "Secure Deposit Payment",

        order_id: paymentData.orderId,

        handler: async function (response) {
          try {
            await api.post(
              `/api/v1/user/confirm-deposit?amount=${paymentData.amount}&razorpay_payment_id=${response.razorpay_payment_id}`
            );

            toast.success(
              "Deposit Successful 🎉",
              {
                theme: "dark",
              }
            );

            navigate("/user/dashboard");
          } catch (err) {
            toast.error(
              "Payment verification failed!",
              {
                theme: "dark",
              }
            );
          }
        },

        prefill: {
          name: "User",
          email: "user@example.com",
          contact: "9999999999",
        },

        theme: {
          color: "#2563eb",
        },
      };

      const rzp = new window.Razorpay(
        options
      );

      rzp.open();
    } catch (err) {
      console.log(err);

      toast.error("Payment error!", {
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
            💰 Deposit Money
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
            Secure Online Deposit 💳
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
            “Digital banking empowers secure and
            seamless financial transactions anytime,
            anywhere.”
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
                Secure Payments
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Your transactions are protected using
                encrypted payment gateways and secure
                verification systems.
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
                Instant Deposit
              </h4>

              <p
                style={{
                  opacity: "0.8",
                  lineHeight: "1.8",
                }}
              >
                Deposit money instantly into your bank
                account with smooth and fast digital
                payment processing.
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
                Experience reliable and secure digital
                banking with modern financial
                technology solutions.
              </p>
            </div>
          </div>
        </div>

        {/* DEPOSIT FORM */}
        <form
          className="mx-auto p-5 text-white"
          style={{
            maxWidth: "650px",
            background:
              "rgba(255,255,255,0.08)",
            borderRadius: "32px",
            backdropFilter: "blur(14px)",
            border:
              "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 8px 32px rgba(0,0,0,0.25)",
          }}
          onSubmit={startPayment}
        >
          {/* HEADER */}
          <div className="text-center mb-4">
            <div className="display-5 mb-3">
              💸
            </div>

            <h2 className="fw-bold">
              Deposit Funds
            </h2>

            <p style={{ opacity: "0.75" }}>
              Enter the amount you want to deposit
              into your account.
            </p>
          </div>

          {/* INPUT */}
          <div className="mb-4">
            <label className="form-label fw-semibold">
              Deposit Amount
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
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value)
                }
                placeholder="Enter amount"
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
              Quick Deposit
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
                      borderRadius: "12px",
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
                Processing...
              </>
            ) : (
              "Proceed to Pay"
            )}
          </button>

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
                  Secure Payment Gateway
                </h6>

                <small style={{ opacity: "0.75" }}>
                  Powered by Razorpay secure payment
                  infrastructure with encrypted
                  transaction processing.
                </small>
              </div>
            </div>
          </div>
        </form>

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
            “Secure payments build trusted digital
            banking experiences.”
          </h5>

          <p
            className="mt-3"
            style={{
              color:
                "rgba(255,255,255,0.5)",
            }}
          >
            © 2026 eBanking Deposit Portal
          </p>
        </div>
      </div>
    </div>
  );
}