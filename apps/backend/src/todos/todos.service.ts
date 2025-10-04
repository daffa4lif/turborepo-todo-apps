import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoInput, Todo } from './todo.schema';
import th from 'zod/v4/locales/th.js';

@Injectable()
export class TodosService {
    private todos: Todo[] = [];

    getTodo(id: string) {
        const todo = this.todos.find(todo => todo.id === id);
        if (!todo) {
            throw new NotFoundException('Todo not found');
        }
        return todo;
    }

    getAllTodos() {
        return this.todos;
    }

    createTodo(todoData: CreateTodoInput) {
        const todo: Todo = {
            ...todoData,
            id: (Math.random() * 1000000).toFixed(0),
            createdAt: new Date().toISOString(),
        }
        this.todos.push(todo);
        return todo;
    }

    updateTodo(id: string, data: Partial<CreateTodoInput>) {
        const idx = this.todos.findIndex(todo => todo.id === id);
        if (idx === -1) {
            throw new NotFoundException('Todo not found');
        }

        this.todos[idx] = {
            ...this.todos[idx],
            ...data,
        }

        return this.todos[idx];
    }

    deleteTodo(id: string) {
        const idx = this.todos.findIndex(todo => todo.id === id);
        if (idx === -1) {
            throw new NotFoundException('Todo not found');
        }
        this.todos.splice(idx, 1);
        
        return true;
    }
}
