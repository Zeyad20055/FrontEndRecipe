import React from "react";

function Footer() {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© 2026 Recipe App. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#222",
    color: "#fff",
    padding: "20px",
    textAlign: "center",
    marginTop: "1px",
  },
  text: {
    color: "#fff",
    fontSize: "14px",
  },
};

export default Footer;
