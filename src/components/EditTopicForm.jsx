"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
const EditTopicForm = ({ id, title, description, category }) => {
  const [newTitle, setNewTitle] = useState(title);
  const [newDescription, setNewDescription] = useState(description);
  const [newCategory, setNewCategory] = useState(category);
  const router = useRouter();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
      const res = await fetch(`${baseUrl}/api/topics/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ newTitle, newDescription, newCategory }),
      });
      if (!res.ok) {
        throw new Error("Failed to update topic");
      }
      router.refresh();
      router.push("/");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    // <div>
    //   <form onSubmit={handleSubmit} className="flex flex-col gap-3" action="">
    //     <input
    //       onChange={(e) => setNewTitle(e.target.value)}
    //       value={newTitle}
    //       className="border border-slate-500"
    //       type="text"
    //       placeholder="Topic Title"
    //     />
    //     <input
    //       onChange={(e) => setNewDescription(e.target.value)}
    //       value={newDescription}
    //       className="border border-slate-500"
    //       type="text"
    //       placeholder="Topic Description"
    //     />
    //     <select
    //       id="categories"
    //       name="categories"
    //       onChange={(e) => setNewCategory(e.target.value)}
    //       value={newCategory}
    //     >
    //       <option value="electronics">General</option>
    //       <option value="fashion">Basic</option>
    //       <option value="beauty">Learning</option>
    //       <option value="home-decor">Idea</option>
    //     </select>
    //     <button className="bg-green-600 font-bold text-white py-3 px-6 w-fit">
    //       Update Topic
    //     </button>
    //   </form>
    // </div>
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Topic Title Input */}
        <input
          onChange={(e) => setNewTitle(e.target.value)}
          value={newTitle}
          className="border border-slate-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          type="text"
          placeholder="Topic Title"
        />

        {/* Topic Description Input */}
        <input
          onChange={(e) => setNewDescription(e.target.value)}
          value={newDescription}
          className="border border-slate-300 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          type="text"
          placeholder="Topic Description"
        />

        {/* Category Selection */}
        <select
          id="categories"
          name="categories"
          onChange={(e) => setNewCategory(e.target.value)}
          value={newCategory}
          className="border border-slate-300 px-4 py-3 rounded-lg bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
        >
          <option value="" disabled>
            Select Category
          </option>
          <option value="General">General</option>
          <option value="Basic">Basic</option>
          <option value="Learning">Learning</option>
          <option value="Idea">Idea</option>
        </select>

        {/* Update Button */}
        <button className="bg-blue-600/30 backdrop-blur-sm border border-blue-400/50 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600/50 transition">
          Update Topic
        </button>
      </form>
    </div>
  );
};

export default EditTopicForm;
