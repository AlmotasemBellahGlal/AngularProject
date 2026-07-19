import { Component } from '@angular/core';
import { TaskService } from '../../Services/task';
import { Task } from '../../Models/task';
import { TaskCard } from "../TaskCard/TaskCard";
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tasks',
  imports: [TaskCard, FormsModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks {

  tasks: Task[] = [];
  searchText:string = '';
  selectedFilter:string = 'all';
  currentPage:number = 1;

itemsPerPage:number = 6;

constructor(

  private taskService: TaskService,

  private router: Router

){}

  ngOnInit(){

    this.loadTasks();

  }

  loadTasks(){

    const currentUser = JSON.parse(
      localStorage.getItem('currentUser')!
    );

    this.taskService
        .getTasks()
        .subscribe({

          next:(data)=>{

            this.tasks = data.filter(

              task => task.userId === currentUser.id

            );

          }

        });

  }
deleteTask(id:string){

  this.taskService
      .deleteTask(id)
      .subscribe({

        next:()=>{

          this.loadTasks();

        }

      });

}

markAsDone(task: Task){

  task.done = true;

  this.taskService
      .updateTask(task)
      .subscribe({

        next:()=>{

          this.loadTasks();

        }

      });

}
changeFilter(filter:string){

  this.selectedFilter = filter;

  this.currentPage = 1;

}
getFilteredTasks(){

  let filteredTasks = this.tasks;

  if(this.selectedFilter === 'completed'){

    filteredTasks = filteredTasks.filter(

      task => task.done

    );

  }

  if(this.selectedFilter === 'pending'){

    filteredTasks = filteredTasks.filter(

      task => !task.done

    );

  }

  return filteredTasks.filter(task =>

    task.title
        .toLowerCase()
        .includes(
          this.searchText.toLowerCase()
        )

  );

}
getPaginatedTasks(){

  const filteredTasks =
    this.getFilteredTasks();

  const startIndex =
    (this.currentPage - 1)
    * this.itemsPerPage;

  const endIndex =
    startIndex + this.itemsPerPage;

  return filteredTasks.slice(
    startIndex,
    endIndex
  );

}
getTotalPages(){

  return Math.ceil(

    this.getFilteredTasks().length
    / this.itemsPerPage

  );

}
nextPage(){

  if(

    this.currentPage
    < this.getTotalPages()

  ){

    this.currentPage++;

  }

}
previousPage(){

  if(this.currentPage > 1){

    this.currentPage--;

  }

}
startEdit(task:Task){

  localStorage.setItem(

    'editingTask',

    JSON.stringify(task)

  );

  this.router.navigate(['/form']);

}
}