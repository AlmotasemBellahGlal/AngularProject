import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../Services/task';
import { Task } from '../../Models/task';
import { TaskCard } from '../TaskCard/TaskCard';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NotificationService } from '../../Services/notification';
import { LoadingService } from '../../Services/loading';

@Component({
  selector: 'app-tasks',
  imports: [TaskCard, FormsModule, RouterLink],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks implements OnInit {
  tasks: Task[] = [];
  searchText: string = '';
  selectedFilter: string = 'all';
  currentPage: number = 1;
  itemsPerPage: number = 6;
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(
    private taskService: TaskService,
    private router: Router,
    private notificationService: NotificationService,
    private loadingService: LoadingService
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser')!);
    this.isLoading = true;
    this.errorMessage = '';
    this.loadingService.show();

    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data.filter(task => task.userId === currentUser.id);
        this.isLoading = false;
        this.loadingService.hide();
      },
      error: () => {
        this.isLoading = false;
        this.loadingService.hide();
        this.errorMessage = 'Could not load tasks. Make sure the server is running.';
      }
    });
  }

  deleteTask(id: string) {
    this.loadingService.show();
    this.taskService.deleteTask(id).subscribe({
      next: () => {
        this.loadingService.hide();
        this.notificationService.show('Task deleted 🗑️');
        this.loadTasks();
      },
      error: () => {
        this.loadingService.hide();
        this.notificationService.show('Failed to delete task.');
      }
    });
  }

  markAsDone(task: Task) {
    const updated = { ...task, done: true };
    this.loadingService.show();
    this.taskService.updateTask(updated).subscribe({
      next: () => {
        this.loadingService.hide();
        this.notificationService.show('Task marked as done ✅');
        this.loadTasks();
      },
      error: () => {
        this.loadingService.hide();
        this.notificationService.show('Failed to update task.');
      }
    });
  }

  changeFilter(filter: string) {
    this.selectedFilter = filter;
    this.currentPage = 1;
  }

  getFilteredTasks(): Task[] {
    let filtered = this.tasks;
    if (this.selectedFilter === 'completed') filtered = filtered.filter(t => t.done);
    if (this.selectedFilter === 'pending') filtered = filtered.filter(t => !t.done);
    return filtered.filter(t =>
      t.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  getPaginatedTasks(): Task[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.getFilteredTasks().slice(start, start + this.itemsPerPage);
  }

  getTotalPages(): number {
    return Math.ceil(this.getFilteredTasks().length / this.itemsPerPage) || 1;
  }

  nextPage() {
    if (this.currentPage < this.getTotalPages()) this.currentPage++;
  }

  previousPage() {
    if (this.currentPage > 1) this.currentPage--;
  }

  startEdit(task: Task) {
    localStorage.setItem('editingTask', JSON.stringify(task));
    this.router.navigate(['/form']);
  }
}
