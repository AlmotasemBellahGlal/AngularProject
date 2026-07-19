// import { Component, EventEmitter, Input, Output } from "@angular/core";

// @Component({
//     selector:'taskcard',
//     templateUrl:'./TaskCard.html',
//     styleUrl:'./TaskCard.css'   
// })

// export class TaskCard{
//     @Input() task:any;

//     markAsDone(){
//   this.task.isDone = true;
// }
// @Output()
// editTask = new EventEmitter<any>();

// editCurrentTask(){

//   this.editTask.emit(this.task);

// }

// @Output()
// deleteTask = new EventEmitter<any>();


// deleteCurrentTask(){

//   this.deleteTask.emit(this.task);

// }
// }

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../Models/task';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-card',
  templateUrl: './taskcard.html',
  styleUrl: './taskcard.css',
  imports: [CommonModule]
})
export class TaskCard {

  @Input() task!: Task;
  @Output()
editTask = new EventEmitter<Task>();
editCurrentTask(){

  this.editTask.emit(this.task);

}
  
@Output()
doneTask = new EventEmitter<any>();
  @Output() deleteTask = new EventEmitter<string>();

  onDelete(){

    this.deleteTask.emit(this.task.id);

  }
  markDone(){

  this.doneTask.emit(this.task);

}

}
