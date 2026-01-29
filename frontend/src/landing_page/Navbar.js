import React from "react";
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom sticky-top">
      <div className="container py-2">
        {/* Logo */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="media/images/logo.svg"
            alt="Logo"
            style={{ width: "120px" }}
          />
        </Link>

        {/* Mobile toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
            <li className="nav-item">
              <NavLink className="nav-link nav-link-custom" to="/about">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link nav-link-custom" to="/product">
                Product
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link nav-link-custom" to="/pricing">
                Pricing
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link nav-link-custom" to="/support">
                Support
              </NavLink>
            </li>

            {/* Divider */}
            <li className="d-none d-lg-block">
              <span className="mx-2 text-muted">|</span>
            </li>

            {/* Auth buttons */}
            <li className="nav-item">
              <NavLink className="btn btn-outline-primary btn-sm px-3" to="/login">
                Login
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="btn btn-primary btn-sm px-3" to="/signup">
                Sign up
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
