import useFetch from "../hooks/useFetch";

function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-card">
        <h1>Dashboard</h1>

        <p>
          Welcome to your Mini Blog Dashboard 🚀
        </p>

        <div className="dashboard-stats">
          <div className="stat-box">
            <h2>25</h2>
            <span>Total Posts</span>
          </div>

          <div className="stat-box">
            <h2>12</h2>
            <span>Published</span>
          </div>

          <div className="stat-box">
            <h2>5</h2>
            <span>Drafts</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;