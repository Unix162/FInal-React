import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="container-fluid bg-danger py-2">
      <div className="container">
        <div className="row align-items-center">
          <div className="col">
            <Link to="/" className="text-white text-decoration-none fw-bold">
              React VOD
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
