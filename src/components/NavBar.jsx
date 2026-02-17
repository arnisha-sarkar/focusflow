import Link from "next/link";
import React from "react";

const NavBar = () => {
  return (
    <div className="bg-slate-900">
      <nav className=" w-11/12 mx-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo Section */}
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-2xl font-bold text-slate-100 cursor-pointer">
                Focus Flow
              </h1>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link href="/" className="text-slate-100  font-medium transition">
                Home
              </Link>
              <Link
                href="/topiclist"
                className="bg-blue-600/30 backdrop-blur-sm border border-blue-400/50 hover:bg-blue-600/50 transition text-white px-4 py-2 rounded-lg "
              >
                Topic Lists
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button className="text-gray-700 outline-none p-2 rounded-md focus:ring-2 focus:ring-blue-500">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Links */}

        {/* <div className="md:hidden bg-gray-50 border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              href="/"
              className="block px-3 py-2 text-gray-700 hover:bg-blue-100 rounded-md"
            >
              Home
            </Link>
            <a
              href="/addTopic"
              className="block px-3 py-2 text-blue-600 font-semibold hover:bg-blue-100 rounded-md"
            >
              Add Topic
            </a>
          </div>
        </div> */}
      </nav>
    </div>
  );
};

export default NavBar;
