import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { Task } from '../task';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select'; 
import { provideNativeDateAdapter } from '@angular/material/core';
import { TaskService } from '../task.service';
 import { ActivatedRoute, Router } from '@angular/router';
 @Component({
  selector: 'app-add-task',
  standalone: true,
   providers: [TaskService,provideNativeDateAdapter()],
  imports: [MatButtonModule, MatCardModule, MatInputModule, MatFormFieldModule, FormsModule,MatSelectModule,MatDatepickerModule],
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css', 

})
export class AddTaskComponent {
  taskTitle: string = '';
  taskDescription: string = '';
  taskStatus:string='';
  taskDue:Date= new Date();
    minDate :Date = new Date();
    statueses = [
    { name: 'Open'},
    { name: 'Started' },
    { name: 'Completed' }
  ];

    constructor(private taskService: TaskService, private router: Router,
   ) {
  }
  

    async onSavingTask(title: string, description: string, status:string, due:Date) {

    let task: Task = {
      id: Number(Math.floor(Math.random() * 100)),
      title: title,
      description: description,
      status: status,
      due:due

    }
    await new Promise<void>((resolve) => {
      this.taskService.addTask(task).subscribe(data => {
      
        let result: any = data;
        if (result) {

          
          this.taskTitle = '';
    this.taskDescription = '';
    this.taskStatus="";
 this.router.navigate(['/']);



        }
        else {

          var error = "An internal error had occurred while processing your request!. Please try again or contact your administrator. ";
      
         
        }
      }
        ,
        (err: { status: number; }) => {
     
          let title = "Error!";
          let description = "An internal error had occurred while processing your request!. Please try again or contact your administrator. ";

          if (err.status === 0) {

            description = "An error had occurred!. Please check your internet connection and try again or contact your administrator. ";
          }

          if (err.status === 401) {

            description = "Invalid/Expired Token!, Please login again ";
          }
        
         
          

        }
      );
      resolve();
    });
  }

}
