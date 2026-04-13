import Users from "@/components/Users";
import { Suspense } from "react";

const getUsersData = async () => {
  const res = await fetch("http://localhost:8000/users");
  return res.json();
};

export default async function Home() {
  const usersPromise = getUsersData();

  return (
    <div className="flex flex-col gap-5 justify-center items-center h-screen">
      <h2 className="text-3xl font-bold ">User Management</h2>

      <Suspense
        fallback={
          <div className="text-center p-10 bg-red-500">Loading....</div>
        }
      >
        <Users usersPromise={usersPromise} />
      </Suspense>
    </div>
  );
}
