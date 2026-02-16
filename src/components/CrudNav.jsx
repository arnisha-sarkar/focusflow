import Link from "next/link";
import React from "react";

const CrudNav = () => {
  return (
    <nav className="flex justify-between items-center bg-[#000] px-8 py-3">
      <Link className="text-white font-bold " href={"/"}>
        go home
      </Link>
      <Link className="bg-[red] p-2" href={"/addTopic"}>
        Add Topic
      </Link>
    </nav>
  );
};

export default CrudNav;
