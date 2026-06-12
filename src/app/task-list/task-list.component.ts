import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; 
import { Task } from '../task';
import { TaskService } from '../task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [MatButtonModule, MatCardModule, RouterLink,CommonModule],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css',
   providers: [TaskService],
})
export class TaskListComponent {
  tasks: Array<Task> = []; 

     constructor(private taskService: TaskService
     ) {
      this.getAllTask();
    }
    


  async getAllTask() {
    await new Promise<void>((resolve) => {

      this.taskService.getAllTasks().subscribe(data => {
        if (data) {

          this.tasks = <Array<Task>><unknown>data;

        }

        resolve();
      });
    });
  }


 deleteTask(id: number) {
   

  }
}
