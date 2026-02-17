import EditTopicForm from "@/components/EditTopicForm";
import React from "react";
const getTopicById = async (id) => {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || "";
    const res = await fetch(`${baseUrl}/api/topics/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("failed to fetch topic");
    }
    return res.json();
  } catch (error) {
    console.log(error);
  }
};
const EditTopic = async ({ params }) => {
  const { id } = await params;
  const { topic } = await getTopicById(id);
  const { title, description, category } = topic;
  return (
    <div>
      <EditTopicForm
        id={id}
        title={title}
        description={description}
        category={category}
      />
    </div>
  );
};

export default EditTopic;
