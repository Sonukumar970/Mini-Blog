function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  return token ? (
    children
  ) : (
    <h2>Access Denied. Please Login.</h2>
  );
}

export default ProtectedRoute;