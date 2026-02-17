import { NextResponse } from "next/server";
import connectMongoDB from "../../../../../libs/mongodb";
import Topic from "../../../../../models/topic";
export async function PUT(requst, { params }) {
  const { id } = await params;
  const {
    newTitle: title,
    newDescription: description,
    newCategory: category,
  } = await requst.json();
  await connectMongoDB();
  await Topic.findByIdAndUpdate(id, {
    title,
    description,
    category,
  });
  return NextResponse.json({ message: "Topic updated" }, { status: 200 });
}

// export async function GET() {
//   await connectMongoDB();
//   const topics = await Topic.find();
//   return NextResponse.json({ topics });
// }

export async function GET(request, { params }) {
  const { id } = await params;
  await connectMongoDB();
  const topic = await Topic.findOne({ _id: id });
  return NextResponse.json({ topic }, { status: 200 });
}
