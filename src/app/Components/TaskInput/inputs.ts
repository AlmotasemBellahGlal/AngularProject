import { Component, OnInit, OnChanges, SimpleChanges, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../Services/task';
import { Router } from '@angular/router';
import { NotificationService } from '../../Services/notification';
import { LoadingService } from '../../Services/loading';

@Component({
  selector: 'app-inputs',
  templateUrl: './inputs.html',
  styleUrl: './inputs.css',
  imports: [FormsModule]
})
export class Inputs implements OnInit, OnChanges {
  constructor(
    private taskService: TaskService,
    private router: Router,
    private notificationService: NotificationService,
    private loadingService: LoadingService
  ) {}

  isEditMode: boolean = false;
  editingTaskId: string = '';
  taskTitle: string = '';
  taskDescription: string = '';
  taskPriority: string = '';
  dueDate: string = '';
  category: string = '';
  tags: string = '';
  formSubmitted: boolean = false;

  @Output() taskAdded = new EventEmitter<any>();
  @Input() taskToEdit: any;

  ngOnInit() {
    const task = localStorage.getItem('editingTask');
    if (task) {
      const editingTask = JSON.parse(task);
      this.isEditMode = true;
      this.editingTaskId = editingTask.id;
      this.taskTitle = editingTask.title;
      this.taskDescription = editingTask.description;
      this.taskPriority = editingTask.priority;
      this.dueDate = editingTask.dueDate;
      this.category = editingTask.category;
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['taskToEdit'] && this.taskToEdit) {
      this.taskTitle = this.taskToEdit.title;
      this.taskDescription = this.taskToEdit.description;
      this.taskPriority = this.taskToEdit.priority;
      this.dueDate = this.taskToEdit.dueDate;
      this.category = this.taskToEdit.category;
      this.tags = this.taskToEdit.tags || '';
    }
  }

  isFormValid(): boolean {
    return !!(this.taskTitle.trim() && this.taskDescription.trim() && this.taskPriority && this.category);
  }

  clearForm() {
    this.taskTitle = '';
    this.taskDescription = '';
    this.taskPriority = '';
    this.dueDate = '';
    this.category = '';
    this.tags = '';
    this.editingTaskId = '';
    this.isEditMode = false;
    this.formSubmitted = false;
  }

  updateTask() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser')!);
    const task = {
      id: this.editingTaskId,
      title: this.taskTitle.trim(),
      description: this.taskDescription.trim(),
      priority: this.taskPriority,
      dueDate: this.dueDate,
      category: this.category,
      done: false,
      userId: currentUser.id
    };

    this.loadingService.show();
    this.taskService.updateTask(task).subscribe({
      next: () => {
        this.loadingService.hide();
        this.notificationService.show('Task updated successfully ✏️');
        localStorage.removeItem('editingTask');
        this.clearForm();
        this.router.navigate(['/tasks']);
      },
      error: () => {
        this.loadingService.hide();
        this.notificationService.show('Failed to update task. Try again.');
      }
    });
  }

  addTask() {
    this.formSubmitted = true;
    if (!this.isFormValid()) return;

    if (this.isEditMode) {
      this.updateTask();
      return;
    }

    const currentUser = JSON.parse(localStorage.getItem('currentUser')!);
    const task = {
      title: this.taskTitle.trim(),
      description: this.taskDescription.trim(),
      priority: this.taskPriority,
      dueDate: this.dueDate,
      category: this.category,
      done: false,
      userId: currentUser.id
    };

    this.loadingService.show();
    this.taskService.addTask(task).subscribe({
      next: () => {
        this.loadingService.hide();
        this.notificationService.show('Task added successfully ✅');
        this.taskAdded.emit(task);
        this.clearForm();
        this.router.navigate(['/tasks']);
      },
      error: () => {
        this.loadingService.hide();
        this.notificationService.show('Failed to add task. Try again.');
      }
    });
  }
}
