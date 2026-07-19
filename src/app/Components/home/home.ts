import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../Services/task';
import { Task } from '../../Models/task';
import { RouterLink } from '@angular/router';
import { LoadingService } from '../../Services/loading';


@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  constructor(
    private taskService: TaskService,
    private loadingService: LoadingService
  ) {}
  hasTasks: boolean = false;
  progressPercentage: number = 0;
  totalTasks: number = 0;
  completedTasks: number = 0;
  pendingTasks: number = 0;
  errorMessage: string = '';
  currentUser: any = null;
  ngOnInit() {
    this.currentUser = JSON.parse(localStorage.getItem('currentUser')!);
    this.loadDashboard();
  }

  loadDashboard() {
    this.loadingService.show();
    this.taskService.getTasks().subscribe({
      next: (tasks: Task[]) => {
        this.loadingService.hide();
        const userTasks = tasks.filter(t => t.userId === this.currentUser.id);
        this.hasTasks = userTasks.length > 0;
        this.totalTasks = userTasks.length;
        this.completedTasks = userTasks.filter(t => t.done).length;
        this.pendingTasks = userTasks.filter(t => !t.done).length;
        this.progressPercentage = this.totalTasks > 0
          ? Math.round((this.completedTasks / this.totalTasks) * 100)
          : 0;
      },
      error: () => {
        this.loadingService.hide();
        this.errorMessage = 'Could not load dashboard. Make sure the server is running.';
      }
    });
  }
}
