import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ActivatedRoute, Router } from '@angular/router';
import { Task } from '../task';
import { FormsModule } from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select'; 
import { provideNativeDateAdapter } from '@angular/material/core';
import { TaskService } from '../task.service';
 
 

@Component({
  selector: 'app-edit-task',
  standalone: true,
    providers: [TaskService,provideNativeDateAdapter()],
  imports: [MatButtonModule, MatCardModule, MatInputModule, MatFormFieldModule, FormsModule,MatSelectModule,MatDatepickerModule],
  templateUrl: './edit-task.component.html',
  styleUrl: './edit-task.component.css'
})
export class EditTaskComponent implements OnInit {
  taskId: number = -1;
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

  task!: Task ;

  constructor(private route: ActivatedRoute, private router: Router,private taskService: TaskService) { }
 
  ngOnInit(): void {
    this.taskId = Number(this.route.snapshot.paramMap.get('id'));

     this.getAllTaskById(this.taskId)
  

  }

    async getAllTaskById(taskId:any) {
    await new Promise<void>((resolve) => {

      this.taskService.getAllTaskById(taskId).subscribe(data => {
        if (data) {

          this.task = <Task><unknown>data;

    if (this.task ) {
      this.taskTitle = this.task.title;
      this.taskDescription = this.task.description;
      this.taskStatus = this.task.status;
      this.taskDue = this.task.due;
    }

        }

        resolve();
      });
    });
  }

      async onSavingTask() {

    let task: Task = {
      id: this.taskId,
      title: this.taskTitle,
      description: this.taskDescription,
      status:  this.taskStatus ,
      due: this.taskDue

    }
    await new Promise<void>((resolve) => {
      this.taskService.updateTask(task, this.taskId).subscribe(data => {
      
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
