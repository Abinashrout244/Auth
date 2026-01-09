import React, { useContext } from "react";
import { AuthContext } from "../context/AuthProvider";

const Home = () => {
  const { user, logout } = useContext(AuthContext);
  return (
    <main className="min-h-screen bg-linear-to-br from-indigo-900 via-purple-800 to-pink-700 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-xl text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome 🎉</h1>
        <p className="text-lg text-white/90 italic">
          You successfully logged in
        </p>

        <div className="mt-6 bg-white/10 p-5 rounded-lg border border-white/20 text-left">
          <p>
            <span className="font-semibold">Username:{user?.displayName}</span>
          </p>
          <p>
            <span className="font-semibold">Email:{user?.email}</span>
          </p>
        </div>

        <button
          onClick={logout}
          className="mt-8 bg-red-500 hover:bg-red-600 py-2 px-6 rounded-lg font-semibold shadow-md"
        >
          Logout
        </button>
      </div>
    </main>
  );
};

export default Home;
