import {
  MiddlewareConsumer,
  Module,
  NestModule,
  RequestMethod,
} from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodosController } from './todos/todos.controller';
import { TodosService } from './todos/todos.service';
import { TodosModule } from './todos/todos.module';
import { LoggerMiddleware } from './middleware/logger.middleware';
import { MongooseModule } from '@nestjs/mongoose';

// //layered
// @Module({
//   imports: [],
//   controllers: [AppController, TodosController],
//   providers: [AppService, TodosService],
// })
// export class AppModule {}

//Domain
@Module({
  imports: [
    MongooseModule.forRoot('mongodb://localhost:27017/todo-portsaid'),
    TodosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  //create middleware => done
  //configure which routes do you want
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: 'todos', method: RequestMethod.ALL });
  }
}

//Domain -> Import (controllers , services)
