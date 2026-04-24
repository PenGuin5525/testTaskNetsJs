import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task } from './task.interface';

@Injectable()
export class TaskService{
  private tasks: Task[] = [];
  private nextId = 1;

  create(createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: this.nextId++,
      title: createTaskDto.title,
      description: createTaskDto.description,
      status: createTaskDto.status,
    };

    this.tasks.push(newTask);
    return newTask;
  }

  findAll(): Task[]{
    return this.tasks;
  }

  findOne(id: number): Task{
    const task = this.tasks.find((item)=>item.id === id);

    if(!task){
      throw new NotFoundException('Задача с id=${id} не найдена');

    }
    return task;
  }
}
