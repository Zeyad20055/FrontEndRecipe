import React from "react";

function Modal({ onClose, children }) {
  return (
    <div
      className="backdrop"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        className="modal"
        tabIndex="-1"
        style={{
          display: "block",
          background: "white",
          borderRadius: "8px",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <div className="modal-dialog" style={{ margin: 0 }}>
          <div className="modal-content">
            <div className="modal-header">
              <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
            </div>
            <div className="modal-body">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;
