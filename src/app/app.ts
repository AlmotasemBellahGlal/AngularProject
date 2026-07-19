import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Components/Header/header';
import { Inputs } from './Components/TaskInput/inputs';
import { TaskList } from './Components/TaskList/TaskList';
import { Footer } from './Components/Footer/footer'; 
import { SlideShow } from './Components/slide-show/slide-show'; 
import { Tabs } from './Components/taps/tabs';
import { Notification } from './Components/notification/notification';
import { Loading } from "./Components/loading/loading";
@Component({
  selector: 'app-root',
  imports: [Header, Inputs, TaskList, Footer, SlideShow, Tabs, Notification, RouterOutlet, Loading],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('lab01');
notificationMessage:string = '';
showNotification:boolean = false;
selectedTask:any = null;
startEdit(task:any){

  this.selectedTask = task;
console.log(task);
}



showToast(message:string){

  this.notificationMessage = message;

  this.showNotification = true;

  setTimeout(() => {

    this.showNotification = false;

  }, 2500);

}
deleteTask(task:any){

  this.tasks = this.tasks.filter(
    t => t !== task
  );
this.showToast("Task Deleted 🗑");
}

  tasks: any[] = [];
  addTask(task:any){
    this.showToast("Task Added Successfully ✅");
 this.tasks.push(task);

  console.log(this.tasks);
}
selectedTab:string = 'all';
changeTab(tab:string){

  this.selectedTab = tab;

}
}
