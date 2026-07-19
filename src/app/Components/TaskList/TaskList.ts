import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TaskCard } from '../TaskCard/TaskCard';
import { Task } from '../../Models/task';

@Component({
  selector: 'app-task-list',
  templateUrl: './TaskList.html',
  styleUrl: './TaskList.css',
  imports: [TaskCard]
})
export class TaskList {
  @Input() tasks: Task[] = [];
  @Input() selectedTab: string = 'all';

  @Output() editTask = new EventEmitter<Task>();
  @Output() doneTask = new EventEmitter<Task>();
  @Output() deleteTask = new EventEmitter<string>();

  onDone(task: Task) {
    this.doneTask.emit(task);
  }

  onEdit(task: Task) {
    this.editTask.emit(task);
  }

  onDelete(id: string) {
    this.deleteTask.emit(id);
  }

  getFilteredTasks(): Task[] {
    if (this.selectedTab === 'all') return this.tasks;
    if (this.selectedTab === 'done') return this.tasks.filter(t => t.done);
    return this.tasks.filter(t => !t.done);
  }
}
