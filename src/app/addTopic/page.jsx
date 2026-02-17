"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
      await fetch("http://localhost:3000/api/topics", {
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
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3" action="">
        <input
          onChange={(e) => setTitle(e.target.value)}
          value={title}
          className="border border-slate-500"
          type="text"
          placeholder="Topic Title"
        />
        <input
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          className="border border-slate-500"
          type="text"
          placeholder="Topic Description"
        />
        <select
          id="categories"
          name="categories"
          value={category} // State connect korlam
          onChange={(e) => setNewCategory(e.target.value)}
        >
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="beauty">Beauty & Health</option>
          <option value="home-decor">Home Decor</option>
        </select>
        <button
          type="submit"
          className="bg-green-600 font-bold text-white py-3 px-6 w-fit"
        >
          Add Topic
        </button>
      </form>
    </div>
  );
};

export default AddTopics;
