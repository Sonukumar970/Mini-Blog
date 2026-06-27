import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState(
    "eve.holt@reqres.in"
  );

  const [password, setPassword] = useState(
    "cityslicka"
  );

  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    // Demo Login
    if (
      email === "eve.holt@reqres.in" &&
      password === "cityslicka"
    ) {
      localStorage.setItem(
        "token",
        "demo-token-123"
      );

      navigate("/dashboard");
    } else {
      setError("❌ Invalid Credentials");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Welcome Back</h1>

        <p className="login-subtitle">
          Login to your Mini Blog account
        </p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Enter email"
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            className="login-btn"
          >
            Login
          </button>
        </form>

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;