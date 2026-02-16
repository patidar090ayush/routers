import React from "react";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { toast } from "react-toastify";
import { useContext } from "react";
import { todocontext } from "../Wrapper";

const Create = () => {
 
 const [todos,settodos] = useContext(todocontext); 

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const SubmitHandler = (data) => {
    const newTodo = {
      ...data,
      isCompleted: false,
      id: nanoid(),
    };

    settodos([...todos, newTodo]);

    toast.success("Todo Created!");

    reset();
  };

  return (
    <div className="text-white border w-[80%] p-10">
      <h1 className="mb-10 text-5xl font-thin">Create Tasks</h1>

      <form onSubmit={handleSubmit(SubmitHandler)}>
        <input
          {...register("title", {
            required: "Title cannot be empty",
            validate: (value) =>
              value.trim() !== "" || "Spaces are not allowed",
          })}
          className="border-b w-full bg-transparent outline-none"
          type="text"
          placeholder="title"
        />

        {errors.title && (
          <small className="text-red-400">{errors.title.message}</small>
        )}

        <button className="mt-5 px-5 py-2 bg-blue-500 rounded">
          Create Todo
        </button>
      </form>
    </div>
  );
};

export default Create;
