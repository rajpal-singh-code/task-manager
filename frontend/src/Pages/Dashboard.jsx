import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Calendar, Flag, Edit2, Trash2 } from "lucide-react";

function Dashboard() {
  const { user, getAllTasks, deleteTask } = useAuth();
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTasks = async () => {
      const res = await getAllTasks();
      if (res?.data) setTasks(res.data);
    };
    fetchTasks();
  }, [getAllTasks]);

  const handleDelete = async (id) => {
    await deleteTask(id);
    setTasks(tasks.filter((task) => task._id !== id));
  };

  return (
    <>
      <Navbar />
      <div className="bg-blue-50 min-h-screen py-10 px-4 md:px-12 md:pt-20">
        <h1 className="text-3xl font-bold text-blue-700 mb-8 text-center">
          Welcome, {user?.fullName || "User"}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {tasks.length === 0 && (
            <p className="col-span-full text-center text-blue-600 font-medium">
              No tasks found. <Link to="/create" className="underline">Create one now!</Link>
            </p>
          )}

          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white rounded-2xl shadow-lg p-5 flex flex-col justify-between hover:shadow-2xl transition"
            >
              <div>
                <h2 className="text-xl font-semibold text-blue-700 mb-2">{task.title}</h2>
                <p className="text-gray-600 text-sm mb-3">{task.description}</p>
                <div className="flex items-center gap-4 text-gray-500 text-sm">
                  <span className="flex items-center gap-1">
                    <Calendar size={16} /> {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1">
                    <Flag size={16} /> {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                  </span>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  onClick={() => navigate(`/task/${task._id}`)}
                  className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition text-sm"
                >
                  <Edit2 size={14} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(task._id)}
                  className="flex items-center gap-1 px-3 py-1 bg-red-500 text-white rounded-xl hover:bg-red-600 transition text-sm"
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Dashboard;
