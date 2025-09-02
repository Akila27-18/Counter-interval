import { useState, useEffect } from "react";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch users when the component mounts
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">User List</h1>

      {loading ? (
        <p className="text-lg">Loading users...</p>
      ) : (
        <ul className="bg-white shadow-md rounded-2xl p-6 w-full max-w-lg">
          {users.map((user) => (
            <li
              key={user.id}
              className="p-3 border-b last:border-none hover:bg-gray-50 transition"
            >
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-500">{user.company.name}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
