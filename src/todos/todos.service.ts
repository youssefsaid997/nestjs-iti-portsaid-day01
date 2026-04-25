import { Injectable } from '@nestjs/common';
import { CreateTodoDto, UpdateTodoDto } from './todos.dtos';
import { InjectModel } from '@nestjs/mongoose';
import { ITodo, TODO_MODEL } from './todo.schema';
import { Model } from 'mongoose';

@Injectable()
export class TodosService {
  todos: CreateTodoDto[] = [];
  constructor(
    @InjectModel(TODO_MODEL) private readonly todoModel: Model<ITodo>,
  ) {}

  async create(newTodo: CreateTodoDto) {
    const todo = new this.todoModel(newTodo);
    await todo.save();
    return todo;
  }

  async getAll() {
    return await this.todoModel.find({});
  }

  getOne(id: string) {
    return this.todos.find((todo) => todo.id === id);
  }

  update(id: string, updatedTodo: UpdateTodoDto) {
    // logic
    const itemIndex = this.todos.findIndex((item) => item?.id === id);
    this.todos[itemIndex] = { ...this.todos[itemIndex], ...updatedTodo };
  }

  delete(id: string) {
    const itemIndex = this.todos.findIndex((item) => item?.id === id);
    return this.todos.splice(itemIndex, 1);
  }
}
