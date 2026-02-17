import Banner from "@/components/Banner";
import TopicsList from "@/components/TopicsList";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center  font-sans ">
      <main className="flex min-h-screen w-11/12 mx-auto flex-col items-center justify-between bg-white sm:items-start">
        <Banner />
        {/* <TopicsList /> */}
      </main>
    </div>
  );
}
