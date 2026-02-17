import Link from "next/link";
import React from "react";

const CrudNav = () => {
  return (
    <nav className="flex justify-between items-center ">
      {/* <Link className="text-white font-bold " href={"/"}>
        go home
      </Link> */}
      <Link
        className="bg-blue-600/30 backdrop-blur-sm border border-blue-400/50 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600/50 transition mx-auto"
        href={"/addTopic"}
      >
        Add Topic
      </Link>
    </nav>
  );
};

export default CrudNav;
