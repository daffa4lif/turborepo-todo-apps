"use client";
import { trpc } from "../../trpc/client";
import CreateTodo from "./CreateTodo";

export default function todos() {

    const {data: todos} = trpc.todo.getAllTodos.useQuery();

    // auto reffetch after update/delete
    const utils = trpc.useUtils();

    const updateMutation = trpc.todo.updateTodo.useMutation({
        onSuccess: () => utils.todo.getAllTodos.invalidate()
    });

    const deleteMutation = trpc.todo.deleteTodo.useMutation({
        onSuccess: () => utils.todo.getAllTodos.invalidate()
    });

    const handleToggle = (todoId: string, completed: boolean) => {
        updateMutation.mutate({
            id: todoId,
            data: { completed: !completed }
        });
    }

    const handleDelete = (todoId: string) => {
        if(confirm("Are you sure you want to delete this todo?")) {
            deleteMutation.mutate({ id: todoId });
        }
    }

    return (
        <div className="space-y-4 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Todo List</h1>
            <CreateTodo />
            {todos?.map((todo) => (
                <div key={todo.id} className="border rounded p-4 bg-white shadow-sm flex justify-between items-start">
                    <div className="flex items-start space-x-3">
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={() => handleToggle(todo.id, todo.completed)}
                        />
                        <div className="">
                            <h3 className="text-lg font-medium">{todo.name}</h3>
                            <p className="text-sm text-gray-500">{todo.description}</p>
                            <div className="">
                                {todo.dueDate && (
                                    <span>Due: {new Date(todo.dueDate).toLocaleDateString()}</span>
                                )}
                                {
                                    todo.priority && (
                                        <span className={`ml-4 px-2 py-1 rounded text-white text-xs ${todo.priority === 'high' ? 'bg-red-500' : todo.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                                            {todo.priority.charAt(0).toUpperCase() + todo.priority.slice(1)}
                                        </span>
                                    )}
                            </div>
                        </div>
                    </div>
                    <button onClick={() => handleDelete(todo.id)}>Delete</button>
                </div>
            ))}
        </div>
    );
}