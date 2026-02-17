import Link from "next/link";
import React from "react";

const Banner = () => {
  return (
    <div className="w-11/12 mx-auto">
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white py-20 px-6 rounded-3xl my-8 shadow-2xl border border-indigo-500/20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight ">
            FlowFocus <span className="text-slate-400">.</span> Simplify Your
            Workflow
          </h1>

          {/* Sub-headline */}
          <p className="text-lg md:text-2xl text-blue-100 mb-10 font-medium max-w-2xl mx-auto leading-relaxed">
            The ultimate hub to create, manage, and organize your topics with
            precision. Stay productive and keep your focus on what matters most.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Link
              href="/addTopic"
              className="bg-white text-blue-800 px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg"
            >
              Get Started — Its Free
            </Link>

            <Link href={"/topiclist"}>
              <button className="bg-blue-600/30 backdrop-blur-sm border border-blue-400/50 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-blue-600/50 transition">
                Explore Topics
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
