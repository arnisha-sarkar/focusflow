"use client";
import React from "react";
import { MdDelete } from "react-icons/md";
import { useRouter } from "next/navigation";
// import { useRouter } from "next/router";
const RemoveBtn = ({ id }) => {
  const router = useRouter();
  const removeTopic = async () => {
    const confirmed = confirm("Are you sure");
    if (confirmed) {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
      const res = await fetch(`${baseUrl}/api/topics?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        router.refresh();
      }
    }
  };
  return (
    <button onClick={removeTopic} className="text-red-400">
      <MdDelete size={24} />
    </button>
  );
};

export default RemoveBtn;
