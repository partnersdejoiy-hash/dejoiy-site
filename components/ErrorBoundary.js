import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("[ErrorBoundary] Component crash caught:", error.message);
    console.error("[ErrorBoundary] Stack:", error.stack);
    console.error("[ErrorBoundary] Component stack:", info?.componentStack);
    this.setState({ info });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#ffffff",
            color: "#172554",
            fontFamily: "Inter, sans-serif",
            padding: "2rem",
            textAlign: "center",
            gap: "1rem"
          }}
        >
          <div style={{ fontSize: "2rem" }}>⚠</div>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 600, color: "#172554" }}>
            Something went wrong
          </h2>
          <p style={{ fontSize: "0.85rem", color: "#55608A", maxWidth: "420px" }}>
            {this.state.error?.message || "An unexpected error occurred."}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, error: null, info: null });
              window.location.reload();
            }}
            style={{
              marginTop: "1rem",
              padding: "0.5rem 1.5rem",
              borderRadius: "9999px",
              background: "rgba(249, 115, 22, 0.15)",
              border: "1px solid rgba(249, 115, 22, 0.5)",
              color: "#7C3AED",
              fontSize: "0.8rem",
              cursor: "pointer"
            }}
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
