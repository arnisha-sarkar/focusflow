"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
const AddTopics = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setNewCategory] = useState("");
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description || !category) {
      alert("title and description are required");
      return;
    }
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
      const res = await fetch(`${baseUrl}/api/topics`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description, category }),
      });

      if (res.ok) {
        router.push("/");
      } else {
        throw new Error("faild to create a topic");
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    // <div>
    //   <form onSubmit={handleSubmit} className="flex flex-col gap-3" action="">
    //     <input
    //       onChange={(e) => setTitle(e.target.value)}
    //       value={title}
    //       className="border border-slate-500"
    //       type="text"
    //       placeholder="Topic Title"
    //     />
    //     <input
    //       onChange={(e) => setDescription(e.target.value)}
    //       value={description}
    //       className="border border-slate-500"
    //       type="text"
    //       placeholder="Topic Description"
    //     />
    //     <select
    //       id="categories"
    //       name="categories"
    //       value={category} // State connect korlam
    //       onChange={(e) => setNewCategory(e.target.value)}
    //     >
    //       <option value="electronics">General</option>
    //       <option value="fashion">Basic</option>
    //       <option value="beauty">Learning</option>
    //       <option value="home-decor">Idea</option>
    //     </select>
    //     <button
    //       type="submit"
    //       className="bg-green-600 font-bold text-white py-3 px-6 w-fit"
    //     >
    //       Add Topic
    //     </button>
    //   </form>
    // </div>
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white">
      <h2 className="text-2xl font-bold text-white mb-6">Create New Topic</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Title Input */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-white ml-1">Title</label>
          <input
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            className="border border-slate-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-slate-700"
            type="text"
            placeholder="What's on your mind?"
          />
        </div>

        {/* Description Input */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-white ml-1">
            Description
          </label>
          <input
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            className="border border-slate-200 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all bg-slate-700"
            type="text"
            placeholder="Add some details..."
          />
        </div>

        {/* Category Dropdown */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-white ml-1">
            Category
          </label>
          <select
            id="categories"
            name="categories"
            value={category}
            onChange={(e) => setNewCategory(e.target.value)} // State updated
            className="border border-slate-200 px-4 py-3 rounded-xl bg-slate-700 text-slate-300 focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
          >
            <option value="" disabled>
              Select a category
            </option>
            <option value="General">General</option>
            <option value="Basic">Basic</option>
            <option value="Learning">Learning</option>
            <option value="Idea">Idea</option>
          </select>
        </div>

        {/* Submit Button */}

        <button
          type="submit"
          className="bg-blue-600/30 backdrop-blur-sm border border-blue-400/50 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600/50 transition"
        >
          Add Topic
        </button>
      </form>
    </div>
  );
};

export default AddTopics;
