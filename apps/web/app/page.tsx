"use client";

import { trpc } from "../trpc/client";

const App = () => {
  const {data} = trpc.todo.getAllTodos.useQuery();
  console.log(data);

  return <div className="text-red-500">Web App</div>;
}

export default App;
