import { Module } from '@nestjs/common';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';
import { MongooseModule } from '@nestjs/mongoose';
import { TODO_MODEL, todoSchema } from './todo.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: TODO_MODEL, schema: todoSchema }]),
  ],
  controllers: [TodosController],
  providers: [TodosService],
})
export class TodosModule {}
