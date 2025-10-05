"use client";

import { useState } from "react";
import { trpc } from "../../trpc/client";

const CreateTodo = () => {
    const [name, setName] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [dueDate, setDueDate] = useState<string>("");
    const [priority, setPriority] = useState<"low" | "medium" | "high" | "">("");

    const utils = trpc.useUtils();

    const mutation = trpc.todo.createTodo.useMutation({
        onSuccess: () => {
            // Reset form fields after successful creation
            setName("");
            setDescription("");
            setDueDate("");
            setPriority("");

            // Invalidate and refetch
            utils.todo.getAllTodos.invalidate();
        }
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if(!name.trim() || !description.trim()) return;

        mutation.mutate({
            name,
            description,
            completed: false,
            dueDate: dueDate || null,
            priority: priority || undefined,
        });
    }


  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto p-6 bg-white rounded shadow">
        <h2 className="text-lg font-bold">Create Todo</h2>
        <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Name</label>
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border rounded w-full py-2 px-3"
            />
        </div>
        <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Description</label>
            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="border rounded w-full py-2 px-3"
            />
        </div>
        <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Due Date</label>
            <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="border rounded w-full py-2 px-3"
            />
        </div>
        <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Priority</label>
            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as "low" | "medium" | "high")}
                className="border rounded w-full py-2 px-3"
            >
                <option value="">Select priority</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>
        </div>
        <button
            type="submit"
            disabled={mutation.isPending}
            className="bg-blue-500 text-white py-2 px-4 rounded"
        >
            {mutation.isPending ? "Creating..." : "Create Todo"}
        </button>
    </form>
    );
}

export default CreateTodo