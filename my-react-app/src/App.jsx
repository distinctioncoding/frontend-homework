import React, { useRef, useState } from "react";
import { normalizePhone, isValidPhone } from "./phone.js";
import "./style.css";
import { fetchApi } from "./utils/fetchApi";

const API_BASE = import.meta.env.VITE_API_BASE || "https://dummyjson.com";

export default function App() {
  // MODE： "signup" | "signin"
  const [mode, setMode] = useState("signup");

  // Signup state
  const [signupForm, setSignupForm] = useState({ name: "", phone: "", password: "" });
  const [signupErrors, setSignupErrors] = useState({});

  // Signin state
  const [signinForm, setSigninForm] = useState({ phone: "", password: "", remember: false });
  const [signinErrors, setSigninErrors] = useState({});

  // Shared UI state
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState("");
  const [toastType, setToastType] = useState(""); // "success" | "error"
  const [showPassword, setShowPassword] = useState(false);
  const toastTimeout = useRef();

  // Helpers
  function showToast(message, type = "error") {
    setToast(message);
    setToastType(type);
    clearTimeout(toastTimeout.current);
    toastTimeout.current = setTimeout(() => {
      setToast("");
      setToastType("");
    }, 3000);
  }

  // Generic phone validator that mutates the copy value
  function validatePhoneOn(values, fieldName = "phone") {
    const rawPhone = (values[fieldName] || "").trim();
    if (!rawPhone) {
      return { [fieldName]: "Phone number is required." };
    }
    const cleaned = normalizePhone(rawPhone);
    console.log("phone debug:", { rawPhone, cleaned });
    if (!isValidPhone(cleaned)) {
      return { [fieldName]: "Enter a valid phone number (e.g. +61 412 345 678)." };
    }
    values[fieldName] = cleaned;
    return {};
  }

  // Validate the complexity of password
  function validatePassword(password) {
    const errors = [];
    const requirements = [];

    if (password.length < 8) {
      requirements.push("length should be at least 8 characters.");
    } else if (!/[A-Z]/.test(password)) {
      requirements.push("should include UPPERCASE letters.");
    } else if (!/[a-z]/.test(password)) {
      requirements.push("should include lowercase letters.");
    } else if (!/[0-9]/.test(password)) {
      requirements.push("should include numbers.");
    } else if (!/[!@#$%^&*(),./<>?;':"{}|_=+-`~]/.test(password)) {
      requirements.push("should include special characters.");
    }

    if (requirements.length > 0) {
      errors.push("The password ");
      errors.push(...requirements);
    }

    return errors;
  }

  /* ---------------- SIGN UP ---------------- */
  function handleSignupChange(e) {
    const { name, value } = e.target;
    setSignupForm((p) => ({ ...p, [name]: value }));
    setSignupErrors((p) => ({ ...p, [name]: "" }));
  }

  /* Modify validateSignup function */
  function validateSignup(values) {
    const errs = {};
    if (!values.name || !values.name.trim()) errs.name = "Name is required.";

    Object.assign(errs, validatePhoneOn(values, "phone"));
    
    const passwordErrors = validatePassword(values.password);
    if (passwordErrors.length > 0) {
      errs.password = passwordErrors.join(" ");
    }

    return errs;
  }

  async function submitSignup(e) {
    e.preventDefault();
    const copy = { ...signupForm };
    const errs = validateSignup(copy);
    console.log("signup validate result:", errs);
    setSignupErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    setToast("");
    setToastType("");
    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(copy),
      });
      const data = await res.json().catch(() => ({}));
      console.log("signup server response:", res.status, data);
      if (!res.ok) {
        if (data.errors && typeof data.errors === "object") {
          setSignupErrors(data.errors);
        } else {
          showToast(data.message || `Sign up failed (${res.status})`, "error");
        }
        return;
      }
      showToast(data.message || "Sign up successful!", "success");
      setSignupForm({ name: "", phone: "", password: "" });
    } catch (err) {
      console.error("signup network error:", err);
      showToast("Network error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  /* ---------------- SIGN IN ---------------- */
  function handleSigninChange(e) {
    const { name, value, type, checked } = e.target;
    const v = type === "checkbox" ? checked : value;
    setSigninForm((p) => ({ ...p, [name]: v }));
    setSigninErrors((p) => ({ ...p, [name]: "" }));
  }

  function validateSignin(values) {
    const errs = {};
    //Object.assign(errs, validatePhoneOn(values, "phone"));
    if (!values.password || !values.password.trim()) errs.password = "Password is required.";
    return errs;
  }

  // 替换后的 submitSignin：将 phone 映射为 username，使用封装好的 fetchApi 并指向外部 API
  async function submitSignin(e) {
    e.preventDefault();
    const copy = { ...signinForm };
    const errs = validateSignin(copy);
    console.log("signin validate result:", errs);
    setSigninErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    setToast("");
    setToastType("");

    try {
      // 将 phone 作为 username 发给 dummyjson
      const payload = {
        username: copy.phone,
        password: copy.password,
      };

      // 使用封装的 fetchApi（你项目中已有）
      const resp = await fetchApi(`${API_BASE}/auth/login`, {
        method: "POST",
        body: JSON.stringify(payload),
      });

      // 假设 fetchApi 返回形如 { success, data, error }
      if (resp && resp.success && resp.data) {
        // 登录成功：resp.data 包含 accessToken 等字段（参照 LoginResponse）
        console.log("signin success data:", resp.data);
        showToast("Sign in successful!", "success");

        // 根据需要存储 token（示例）
        try {
          if (resp.data.accessToken) {
            localStorage.setItem("accessToken", resp.data.accessToken);
          }
          if (resp.data.refreshToken) {
            localStorage.setItem("refreshToken", resp.data.refreshToken);
          }
        } catch (err) {
          // localStorage 可能在某些隐私模式下失败
          console.warn("Could not persist tokens:", err);
        }

        setSigninForm({ phone: "", password: "", remember: false });
      } else {
        // 错误信息优先使用 resp.error，如果 resp.data 里有 message 也可使用
        const msg = (resp && resp.error) || (resp && resp.data && resp.data.message) || "Sign in failed";
        showToast(msg, "error");
      }
    } catch (err) {
      console.error("signin network error:", err);
      showToast("Network error. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  }

  /* ---------------- RENDER ---------------- */
  return (
    <div className="bg-photo">
      <main className="shell">
        <section className="hero" aria-labelledby="welcome-title">
          <h1 id="welcome-title" className="hero-title">Welcome to Paint Quote System</h1>
          <p className="hero-desc">
            Consequat adipisicing ea do labore irure adipisicing occaecat cupidatat excepteur duis mo
          </p>
        </section>

        <section className="card" aria-labelledby={mode === "signup" ? "signup-title" : "signin-title"}>
          <div className="card-inner">
            {mode === "signup" ? (
              <>
                <h2 id="signup-title" className="card-title">Sign Up</h2>
                <p className="card-subtitle">Enter details to create your account</p>

                <form id="signup-form" className="form" noValidate onSubmit={submitSignup}>
                  <div className="field">
                    <label htmlFor="name">Your name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      value={signupForm.name}
                      onChange={handleSignupChange}
                      aria-invalid={!!signupErrors.name}
                      aria-describedby={signupErrors.name ? "err-name" : undefined}
                    />
                    {signupErrors.name ? (
                      <small id="err-name" className="error" role="alert" aria-live="polite">
                        {signupErrors.name}
                      </small>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="phone-signup">Phone number</label>
                    <input
                      id="phone-signup"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={signupForm.phone}
                      onChange={handleSignupChange}
                      aria-invalid={!!signupErrors.phone}
                      aria-describedby={signupErrors.phone ? "err-phone-signup" : undefined}
                    />
                    {signupErrors.phone ? (
                      <small id="err-phone-signup" className="error" role="alert" aria-live="polite">
                        {signupErrors.phone}
                      </small>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="password">Password</label>
                    <input
                      id="password"
                      name="password"
                      type="text"
                      placeholder="Enter your Password"
                      value={signupForm.password}
                      onChange={handleSignupChange}
                    />
                    {signupErrors.password ? (
                      <small id="err-password" className="error" role="alert" aria-live="polite">
                        {signupErrors.password}
                      </small>
                    ) : null}
                  </div>

                  <button className="btn btn-primary" type="submit" disabled={loading}>
                    {loading ? "Sending..." : "Sign up"}
                  </button>

                  <p className="footnote">
                    Already have an account?{" "}
                    <a href="#" className="link" onClick={(e) => { e.preventDefault(); setMode("signin"); }}>
                      Sign in
                    </a>
                  </p>
                </form>
              </>
            ) : (
              <>
                <h2 id="signin-title" className="card-title">Sign In</h2>
                <p className="card-subtitle">Enter details to sign in your account</p>

                <form id="signin-form" className="form" noValidate onSubmit={submitSignin}>
                  <div className="field">
                    <label htmlFor="phone-signin">Phone number</label>
                    <input
                      id="phone-signin"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={signinForm.phone}
                      onChange={handleSigninChange}
                      aria-invalid={!!signinErrors.phone}
                      aria-describedby={signinErrors.phone ? "err-phone-signin" : undefined}
                    />
                    {signinErrors.phone ? (
                      <small id="err-phone-signin" className="error" role="alert" aria-live="polite">
                        {signinErrors.phone}
                      </small>
                    ) : null}
                  </div>

                  <div className="field">
                    <label htmlFor="password">Password
                      <a className="hint" href="#" onClick={(ev) => { ev.preventDefault(); showToast("Forgot password flow", "error"); }}>
                        Forgot?
                      </a>
                    </label>

                    <div className="input-with-icon">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={signinForm.password}
                        onChange={handleSigninChange}
                        aria-invalid={!!signinErrors.password}
                        aria-describedby={signinErrors.password ? "err-password" : undefined}
                      />
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword((s) => !s)}
                      >
                        {showPassword ? "🙈" : "👁️"}
                      </button>
                    </div>
                    {signinErrors.password ? (
                      <small id="err-password" className="error" role="alert" aria-live="polite">
                        {signinErrors.password}
                      </small>
                    ) : null}
                  </div>

                  <div className="field field-row">
                    <label className="checkbox">
                      <input
                        type="checkbox"
                        name="remember"
                        checked={signinForm.remember}
                        onChange={handleSigninChange}
                      />{" "}
                      Remember login
                    </label>
                  </div>

                  <button className="btn btn-primary full" type="submit" disabled={loading}>
                    {loading ? "Signing..." : "Sign in"}
                  </button>

                  <p className="footnote">
                    Don't have an account?{" "}
                    <a href="#" className="link" onClick={(e) => { e.preventDefault(); setMode("signup"); }}>
                      Sign up
                    </a>
                  </p>
                </form>
              </>
            )}
          </div>
        </section>
      </main>

      {/* Toast */}
      <div id="toast-root" aria-live="polite" aria-atomic="true" style={{ position: "fixed", top: 32, right: 32, zIndex: 9999, pointerEvents: "none" }}>
        {toast ? (
          <div className={`toast ${toastType === "error" ? "toast--error" : "toast--success"}`} role="status" style={{ pointerEvents: "auto" }}>
            {toast}
          </div>
        ) : null}
      </div>
    </div>
  );
}