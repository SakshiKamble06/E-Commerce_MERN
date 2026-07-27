import React from "react";
import { Spinner } from "react-bootstrap";

const Loader = ({ label = "Loading..." }) => (
  <div className="d-flex flex-column align-items-center justify-content-center py-5 gap-3 text-navy">
    <Spinner animation="border" style={{ color: "var(--accent)" }} />
    <span className="small text-muted">{label}</span>
  </div>
);

export default Loader;
