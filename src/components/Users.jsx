"use client";
import { use, useState } from "react";
const Users = ({ usersPromise }) => {
  const initialUsers = use(usersPromise);
  console.log(initialUsers)
  const [users, setUsers] = useState(initialUsers)

  const handleAddUser = async (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;

    const res = await fetch("http://localhost:8000/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email, 
      }),
    });

    

    const updatedUsers = await res.json();

    setUsers(updatedUsers)
  };

  return (
    <div className="space-y">
      <form onSubmit={handleAddUser} className="flex flex-col gap-3 mb-10">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="border p-2 mr-2"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Add User
        </button>
      </form>
      <div className="border p-10 rounded-xl space-y-3">
        {users.map((user) => (
          <div className="text-center border min-w-xl py-1" key={user.id}>
            <h2 className="font-bold text-orange-600">{user.name}</h2>
            <p className="text-pink-300 text-sm">{user.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
