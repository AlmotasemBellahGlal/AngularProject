import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../Models/task';
import { CommonModule, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-task-card',
  templateUrl: './TaskCard.html',
  styleUrl: './TaskCard.css',
  imports: [CommonModule, TitleCasePipe]
})
export class TaskCard {
  @Input() task!: Task;

  @Output() editTask = new EventEmitter<Task>();
  @Output() doneTask = new EventEmitter<Task>();
  @Output() deleteTask = new EventEmitter<string>();

  showDeleteModal: boolean = false;

  editCurrentTask() {
    this.editTask.emit(this.task);
  }

  markDone() {
    this.doneTask.emit(this.task);
  }

  confirmDelete() {
    this.showDeleteModal = true;
  }

  cancelDelete() {
    this.showDeleteModal = false;
  }

  onDelete() {
    this.showDeleteModal = false;
    this.deleteTask.emit(this.task.id);
  }
}
