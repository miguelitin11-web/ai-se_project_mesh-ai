import { useState } from "react";
import { useFormWithValidation } from "../../hooks/useFormWithValidation";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import { registerUser } from "../../utils/api";

export default function Register() {
  const navigate = useNavigate();
  const { values, errors, isValid, handleChange } = useFormWithValidation();
  console.log(errors);
  const [registerError, setRegisterError] = useState("");
  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await registerUser(values.name, values.email, values.password);
      navigate("/login");
    } catch (error) {
      console.log(error);
      setRegisterError(
        error instanceof Error ? error.message : "Registration failed",
      );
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
        <h1 className="register-login__textheader">Create Account</h1>
        <p className="register-login__paragraph">
          Access your organisation’s secure workspace
        </p>
        <>
          <div className="register-login__nav">
            <NavLink to="/login" className={getNavLinkClass}>
              Login
            </NavLink>

            <NavLink to="/register" className={getNavLinkClass}>
              Register
            </NavLink>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="register__name">
              <p className="name__paragraph">Name</p>
              <input
                className={`register__name-input ${errors.name ? "register-login__input__error" : ""}`}
                type="text"
                name="name"
                value={values.name || ""}
                onChange={handleChange}
                required
                minLength={2}
                maxLength={40}
              />
            </div>
            <p className="form__status">{errors.name}</p>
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
            {registerError && <p className="error">{registerError}</p>}
            <button
              className="register-login__button"
              type="submit"
              disabled={!isValid}
            >
              Create Acccount
            </button>
          </form>
        </>
      </div>
    </>
  );
}
