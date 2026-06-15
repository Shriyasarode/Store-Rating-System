import { useEffect, useState } from "react";
import API from "../services/api";

function UserDashboard() {
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {
    const res = await API.get("/stores/search");
    setStores(res.data);
  };

  const searchStores = async () => {
    const res = await API.get(`/stores/search?name=${search}`);
    setStores(res.data);
  };

  const submitRating = async (storeId, rating) => {
    await API.post("/ratings", {
      store_id: storeId,
      rating: Number(rating),
    });

    alert("Rating submitted/updated");
    fetchStores();
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div>
      <h2>User Dashboard</h2>

      <p>
        Logged in as: <b>{user?.name}</b> ({user?.role})
      </p>

      <button onClick={logout}>Logout</button>

      <br />
      <br />

      <input
        type="text"
        placeholder="Search store by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={searchStores}>Search</button>
      <button onClick={fetchStores}>Show All</button>

      <hr />

      <h3>Stores</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Store Name</th>
            <th>Address</th>
            <th>Overall Rating</th>
            <th>Your Rating</th>
            <th>Submit Rating</th>
          </tr>
        </thead>

        <tbody>
          {stores.map((store) => (
            <tr key={store.store_id}>
              <td>{store.store_name}</td>
              <td>{store.address}</td>
              <td>{store.overall_rating || "No Rating"}</td>
              <td>{store.user_submitted_rating || "Not Rated"}</td>
              <td>
                <select
                  onChange={(e) => submitRating(store.store_id, e.target.value)}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select
                  </option>
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserDashboard;
