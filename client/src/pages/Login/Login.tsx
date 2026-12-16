import { useFormWithValidation } from "../../hooks/useFormWithValidation";
import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { loginUser } from "../../utils/api";
import { useAuth } from "../../contexts/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { values, errors, isValid, handleChange } = useFormWithValidation();

  const { login } = useAuth();
  const [loginError, setLoginError] = useState("");
  const location = useLocation();
  console.log(location.state);
  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      const res = await loginUser(values.email, values.password);
      if (res.data) {
        login(res.data.user, res.data.token);
        console.log(
          "navigating to:",
          location.state ? location.state.from : "/knowledge",
        );
        navigate(location.state ? location.state.from : "/knowledge");
      }
    } catch (_error) {
      setLoginError("Login failed");
    }
  }

  function getNavLinkClass({ isActive }: { isActive: boolean }) {
    return isActive
      ? "nav__link nav__link--pressed registerlogin-nav__link"
      : "nav__link registerlogin-nav__link";
  }

  return (
    <>
      <header className="register-login__header">
        <img
          className="registerlogin-header__logo"
          alt="MeshAI logo"
          src={logo}
        />
      </header>
      <div className="register-login__div">
        <h1>Sign in</h1>
        <p className="register-login__paragraph">
          Access your organisation’s secure workspace
        </p>
        <div className="register-login__nav">
          <NavLink to="/login" className={getNavLinkClass}>
            Login
          </NavLink>

          <NavLink to="/register" className={getNavLinkClass}>
            Register
          </NavLink>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="register-login__email">
            <p className="email__paragraph">Email</p>
            <input
              className={`register-login__email-input ${errors.email ? "register-login__input__error" : ""}`}
              type="email"
              name="email"
              value={values.email || ""}
              onChange={handleChange}
              required
            />
          </div>
          <p className="form__status">{errors.email}</p>
          <div className="register-login__password">
            <p className="password__paragraph">Password</p>
            <input
              className={`register-login__password-input ${errors.password ? "register-login__input__error" : ""}`}
              type="password"
              name="password"
              value={values.password || ""}
              onChange={handleChange}
              required
              minLength={8}
            />
          </div>
          <p className="form__status">{errors.password}</p>
          {loginError && <p className="error">{loginError}</p>}
          <button
            className="register-login__button"
            type="submit"
            disabled={!isValid}
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
}
