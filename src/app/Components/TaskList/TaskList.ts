import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskCard } from '../TaskCard/TaskCard';
@Component({
  selector: 'app-task-list',
  templateUrl: './tasklist.html',
  styleUrl: './tasklist.css',
  imports:[TaskCard]
})

export class TaskList {
  @Input() tasks:any[] = [];


  @Output()
editTask = new EventEmitter<any>();
@Output()
doneTask = new EventEmitter<any>();
onDone(task:any){

  this.doneTask.emit(task);

}

onEdit(task:any){

  this.editTask.emit(task);

}

  @Input() selectedTab:string = 'all';
  getFilteredTasks() {

  if (this.selectedTab === 'all') {
    return this.tasks;
  }

  if (this.selectedTab === 'done') {
    return this.tasks.filter(task => task.isDone);
  }

  return this.tasks.filter(task => !task.isDone);

}

@Output() deleteTask = new EventEmitter<any>();

onDelete(task:any){
  this.deleteTask.emit(task);
}
}