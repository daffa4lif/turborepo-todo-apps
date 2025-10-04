import { Input, Mutation, Query, Router } from "nestjs-trpc";
import { TodosService } from "./todos.service";
import z from "zod";
import { type CreateTodoInput, createTodoSchema, todoShema } from "./todo.schema";

@Router({ alias: 'todo' })
export class TodoRouter {
    constructor(private readonly todosService: TodosService) {}

    @Query({
        input: z.object({ id: z.string() }),
        output: todoShema
    })
    getTodoById(@Input('id') id: string) {
        return this.todosService.getTodo(id);
    }

    @Query({
        output: z.array(todoShema)
    })
    getAllTodos() {
        return this.todosService.getAllTodos();
    }

    @Mutation({
        input: createTodoSchema,
        output: todoShema
    })
    createTodo(@Input() todoData: CreateTodoInput) {
        return this.todosService.createTodo(todoData);
    }

    @Mutation({
        input: z.object({ id: z.string(), data: createTodoSchema.partial() }),
        output: todoShema
    })
    updateTodo(@Input('id') id: string, @Input('data') data: Partial<CreateTodoInput>) {
        return this.todosService.updateTodo(id, data); 
    }

    @Mutation({
        input: z.object({ id: z.string() }),
        output: z.boolean()
    })
    deleteTodo(@Input('id') id: string) {
        return this.todosService.deleteTodo(id);
    }
}