import React from "react";

const EditTopicForm = () => {
  return (
    <div>
      <form className="flex flex-col gap-3" action="">
        <input
          className="border border-slate-500"
          type="text"
          placeholder="Topic Title"
        />
        <input
          className="border border-slate-500"
          type="text"
          placeholder="Topic Description"
        />
        <select id="categories" name="categories">
          <option value="electronics">Electronics</option>
          <option value="fashion">Fashion</option>
          <option value="beauty">Beauty & Health</option>
          <option value="home-decor">Home Decor</option>
        </select>
        <button className="bg-green-600 font-bold text-white py-3 px-6 w-fit">
          Update Topic
        </button>
      </form>
    </div>
  );
};

export default EditTopicForm;
