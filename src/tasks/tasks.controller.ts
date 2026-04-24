import { Controller, Get, Post, Body, Param, ParseIntPipe, } from '@nestjs/common';
import type { Task } from './task.interface';
import { CreateTaskDto } from './dto/create-task.dto';
import { TaskService } from './tasks.service';
@Controller('tasks')
export class TasksController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  findAll():Task[]{
    return this.taskService.findAll();
  }
  @Post()
  create(@Body() createTaskDto: CreateTaskDto): Task{
    return this.taskService.create(createTaskDto);
  }
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number):Task{
    return this.taskService.findOne(id);
  }
}
