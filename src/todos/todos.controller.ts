import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import { ZopPipe } from 'src/pipes/zod.pip';
import { CreateTodoSchema, UpdateTodoSchema } from './todos.dtos';
import type { CreateTodoDto, UpdateTodoDto } from './todos.dtos';

@Controller('todos')
export class TodosController {
  constructor(private todosService: TodosService) {}
  @Get()
  async getTodos() {
    return await this.todosService.getAll();
  }

  @Get(':id')
  getOneTodo(@Param('id') id: string) {
    return this.todosService.getOne(id);
  }

  //@Req() => entire request , req.body
  //@Body() =>  request body
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async createTodo(
    @Body(new ZopPipe(CreateTodoSchema)) newTodo: CreateTodoDto,
  ) {
    return await this.todosService.create(newTodo);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  deleteTodo(@Param('id') id: string) {
    return this.todosService.delete(id);
  }

  @Patch(':id')
  updateTodo(
    @Param('id') id: string,
    @Body(new ZopPipe(UpdateTodoSchema)) updatedTodo: UpdateTodoDto,
  ) {
    return this.todosService.update(id, updatedTodo);
  }
}

// HTTP Methods
// GET,POST /todos , GET,DELETE /todos/123-4567-812
// PATCH/PUT /todos/123-4567-812
// GET /users/2t34-567/todos
