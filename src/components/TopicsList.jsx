import React from "react";
import RemoveBtn from "./RemoveBtn";
import Link from "next/link";
import { HiPencilAlt } from "react-icons/hi";
const TopicsList = () => {
  return (
    <div className="p-4 border border-slate-300 my-3 flex justify-between gap-5 items-start">
      <h1 className="font-bold text-2xl">Title</h1>
      <p>description</p>
      {/* <label for="categories">Category pochondo korun:</label>
      <select id="categories" name="categories">
        <option value="electronics">Electronics</option>
        <option value="fashion">Fashion</option>
        <option value="beauty">Beauty & Health</option>
        <option value="home-decor">Home Decor</option>
      </select> */}
      <h3>categories</h3>
      <div className="flex gap-2">
        <RemoveBtn />
        <Link href="/editTopic/123">
          <HiPencilAlt size="24" />
        </Link>
      </div>
    </div>
  );
};

export default TopicsList;
