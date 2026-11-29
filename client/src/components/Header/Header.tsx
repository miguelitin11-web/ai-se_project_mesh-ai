import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./Header.css";
import { useAuth } from "../../contexts/AuthContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import chevronDown from "../../assets/chevron-down@3x.png";
import doorIcon from "../../assets/Icon.png";

type Props = {
  onMenuOpen: () => void;
  onMenuClose: () => void;
  isMobileMenuOpen: boolean;
};

export default function Header({
  onMenuOpen,
  onMenuClose,
  isMobileMenuOpen,
}: Props) {
  const { isAuthenticated, currentUser, logout } = useAuth();
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  function getNavLinkClass({ isActive }: { isActive: boolean }) {
    return isActive ? "nav__link nav__link--pressed" : "nav__link";
  }

  return (
    <header className={isMobileMenuOpen ? "header header_mobile" : "header"}>
      <button
        type="button"
        className="header__menu-btn"
        aria-label="Open menu"
        onClick={() => onMenuOpen()}
      />
      <img src={logo} className="header__logo" alt="Mesh AI logo" />
      <nav
        className={
          isMobileMenuOpen ? "header__nav header__nav_mobile" : "header__nav"
        }
      >
        {isAuthenticated && (
          <>
            <NavLink
              to="/knowledge"
              className={getNavLinkClass}
              onClick={onMenuClose}
            >
              Knowledge Base
            </NavLink>
            <NavLink
              to="/chat"
              className={getNavLinkClass}
              onClick={onMenuClose}
            >
              Chat
            </NavLink>
            <div className="account__logout">
              <button
                type="button"
                className="header__dropdown-btn"
                aria-haspopup="menu"
                aria-expanded={isAccountMenuOpen}
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
              >
                {currentUser?.name}'s Account{" "}
                {
                  <img
                    className={`login-out__icon ${isAccountMenuOpen ? "login-out__icon-rotated" : ""}`}
                    src={chevronDown}
                    alt="x icon for login-out"
                  />
                }
              </button>

              {isAccountMenuOpen && (
                <ul className="header__menu" role="menu">
                  <li role="none">
                    {
                      <button
                        className="header__menu-logout"
                        type="button"
                        role="menuitem"
                        onClick={() => handleLogout()}
                      >
                        Log out <img className="door__icon" src={doorIcon} />
                      </button>
                    }
                  </li>
                </ul>
              )}
            </div>
          </>
        )}
      </nav>
    </header>
  );
}
