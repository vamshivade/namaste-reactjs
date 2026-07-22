import { useRouteError, Link } from "react-router-dom";

export const Error = () => {
  const error = useRouteError();
  console.log(error);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#fff7ed",
      }}
    >
      <div
        style={{
          textAlign: "center",
          background: "#fff",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
          maxWidth: "500px",
          width: "90%",
        }}
      >
        <h1 style={{ fontSize: "70px", color: "#ff6b00", margin: 0 }}>
          {error?.status}
        </h1>

        <h2 style={{ margin: "10px 0" }}>Oops! Page {error?.statusText}</h2>

        <p style={{ color: "#888" }}>
          {error?.data || "Something went wrong."}
        </p>

        <Link
          to="/"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "12px 24px",
            background: "#ff6b00",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "bold",
          }}
        >
          🏠 Back to Home
        </Link>
      </div>
    </div>
  );
};
