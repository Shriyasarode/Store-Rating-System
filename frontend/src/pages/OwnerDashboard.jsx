import { useEffect, useState } from "react";
import API from "../services/api";

function OwnerDashboard() {
  const [dashboard, setDashboard] = useState([]);
  const [ratedUsers, setRatedUsers] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchDashboard();
    fetchRatedUsers();
  }, []);

  const fetchDashboard = async () => {
    const res = await API.get("/owner/dashboard");
    setDashboard(res.data);
  };

  const fetchRatedUsers = async () => {
    const res = await API.get("/owner/ratings/users");
    setRatedUsers(res.data);
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div>
      <h2>Owner Dashboard</h2>

      <p>
        Logged in as: <b>{user?.name}</b> ({user?.role})
      </p>

      <button onClick={logout}>Logout</button>

      <hr />

      <h3>Store Summary</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Store Name</th>
            <th>Average Rating</th>
            <th>Total Ratings</th>
          </tr>
        </thead>

        <tbody>
          {dashboard.map((item) => (
            <tr key={item.store_id}>
              <td>{item.store_name}</td>
              <td>{item.average_rating || "No Rating"}</td>
              <td>{item.total_ratings}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      <h3>Users Who Rated Store</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>User Name</th>
            <th>Email</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>
          {ratedUsers.map((user, index) => (
            <tr key={index}>
              <td>{user.user_name}</td>
              <td>{user.email}</td>
              <td>{user.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OwnerDashboard;
