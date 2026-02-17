import React from "react";
import RemoveBtn from "./RemoveBtn";
import Link from "next/link";
import { HiPencilAlt } from "react-icons/hi";
const getTopics = async () => {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
    const res = await fetch(`${baseUrl}/api/topics`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Failed to fetch topics");
    }
    return res.json();
  } catch (error) {
    console.log("Error loading topics", error);
  }
};
const TopicsList = async () => {
  const data = await getTopics();
  const topics = data?.topics || [];
  return (
    <>
      {topics.map((t) => (
        <div
          key={t._id}
          className="p-4 border border-slate-300 my-3 flex justify-between gap-5 items-center mx-auto w-full"
        >
          <div className="p-4 border border-slate-300 my-3 flex justify-between gap-5 items-center w-[50%] mx-auto">
            <h1 className="font-bold text-2xl">{t.title}</h1>
            <p>{t.description}</p>
            {/* <label for="categories">Category pochondo korun:</label>
      <select id="categories" name="categories">
        <option value="electronics">Electronics</option>
        <option value="fashion">Fashion</option>
        <option value="beauty">Beauty & Health</option>
        <option value="home-decor">Home Decor</option>
      </select> */}
            <h3>{t.category}</h3>
            <div className="flex gap-2">
              <RemoveBtn id={t._id} />
              <Link href={`/editTopic/${t._id}`}>
                <HiPencilAlt size="24" />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </>
  );
};

export default TopicsList;
