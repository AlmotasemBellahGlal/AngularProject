import { Component } from '@angular/core';
import { TaskService } from '../../Services/task';
import { Task } from '../../Models/task';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(
  private taskService: TaskService
){}
hasTasks:boolean = false;
progressPercentage:number = 0;
  totalTasks:number = 0;

completedTasks:number = 0;

pendingTasks:number = 0;
ngOnInit(){

  this.loadDashboard();

}
loadDashboard(){

  const currentUser = JSON.parse(

    localStorage.getItem('currentUser')!

  );

  this.taskService
      .getTasks()
      .subscribe({

        next:(tasks:Task[])=>{

          const userTasks = tasks.filter(

            task => task.userId === currentUser.id

          );
          this.hasTasks = userTasks.length > 0;

          this.totalTasks =
            userTasks.length;

          this.completedTasks =
            userTasks.filter(

              task => task.done

            ).length;

          this.pendingTasks =
            userTasks.filter(

              task => !task.done

            ).length;
            if(this.totalTasks > 0){

  this.progressPercentage =

    Math.round(

      (this.completedTasks /
      this.totalTasks) * 100

    );

}
else{

  this.progressPercentage = 0;

}

        }

      });

}

}
