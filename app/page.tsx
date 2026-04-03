"use client"
import { signIn, useSession } from "next-auth/react";
import { useState } from "react";


export default function Home() {
  const { data: session, status } = useSession()
  console.log("user is : ", session, "status", status)

  const userStatus = () => {
    if (status === "loading") return <p>Loading...</p>
    if (!session) return <p>You are not logged in</p>
    return <p>Welcome {session.user?.email}</p>
  }

  const [tasks, setTasks] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const addTask = () => {
    if (input.trim() === "") return; // খালি ইনপুট আটকানোর জন্য
    setTasks([...tasks, input]);    // নতুন টাস্ক যোগ করা
    setInput("");                  // ইনপুট ফিল্ড খালি করা
  };
  const deleteTask = (indexToDrop: number) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDrop);
    setTasks(updatedTasks);
  };
  const clientId = process.env.GOOGLE_CLIENT_ID!
  const clientSecret = process.env.GOOGLE_CLIENT_SEC!
  console.log(clientId, clientSecret)
  return (
    <main className="text-gray-700 min-h-screen p-8 bg-gray-50">
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-4 text-gray-800">My Task Tracker 📝</h1>

        {/* টাস্ক ইনপুট করার জায়গা */}
        <div className="flex gap-2 mb-6 text-gray-700">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            type="text"
            placeholder="write a task"
            className="flex-1 border p-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button onClick={addTask} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            Add
          </button>
        </div>

        {/* টাস্ক লিস্ট */}
        <ul className="space-y-3">
          {tasks.map((task, index) => (
            <li key={index} className="flex justify-between items-center p-3 bg-gray-100 rounded-lg">
              <span>{task}</span>
              <button className="text-red-500" onClick={() => deleteTask(index)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <button
          onClick={() => signIn("google")}
          className="bg-blue-500 rounded-md px-3 py-1 shadow-md shadow-blue-200 text-white font-semibold text-center cursor-pointer hover:scale-105 active:scale-90 transition-all duration-300">Google Sign in</button>
      </div>
      {userStatus()}
    </main>
  );
}
