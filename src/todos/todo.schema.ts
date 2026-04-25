import { Schema, Document } from 'mongoose';

//v1 functional
export interface ITodo extends Document {
  title: string;
  description?: string;
  completed?: boolean;
  createAt: Date;
  updateAt: Date;
}

export const todoSchema = new Schema<ITodo>({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: { type: String, trim: true },
  completed: { type: Boolean, default: false },
});

export const TODO_MODEL = 'Todo';

//v2 decorator
// type TodoDocument = HydratedDocument<Todo>;

// @Schema({ timestamps: true })
// export class Todo {
//   @Prop({ required: true, trim: true })
//   title: string;

//   @Prop({ trim: true })
//   description;
// }

// export const todoSchema = SchemaFactory.createForClass(Todo);
