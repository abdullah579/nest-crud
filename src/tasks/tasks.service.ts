import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
  ) {}

  findAll() {
    return this.taskRepo.find();
  }

  findOne(id: number) {
    return this.taskRepo.findOneBy({ id });
  }

  create(createTaskDto: CreateTaskDto) {
    const task = this.taskRepo.create(createTaskDto);
    return this.taskRepo.save(task);
  }

  async update(id: number, updateTaskDto: UpdateTaskDto) {
    await this.taskRepo.update(id, updateTaskDto);
    return this.taskRepo.findOneBy({ id });
  }

  async remove(id: number) {
    await this.taskRepo.delete(id);
    return { deleted: true };
  }
}
