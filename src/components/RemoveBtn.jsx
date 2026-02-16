import React from "react";
import { MdDelete } from "react-icons/md";
const RemoveBtn = () => {
  return (
    <button className="text-red-400">
      <MdDelete size={24} />
    </button>
  );
};

export default RemoveBtn;
