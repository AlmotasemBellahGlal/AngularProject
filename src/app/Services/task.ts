import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from '../Models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient);

  apiUrl = 'http://localhost:3000/tasks';

getTasks(){

  return this.http.get<Task[]>(
    this.apiUrl
  );

}

  addTask(task:Task){

    return this.http.post<Task>(
      this.apiUrl,
      task
    );

  }

deleteTask(id:string){

  return this.http.delete(

    `${this.apiUrl}/${id}`

  );

}

updateTask(task:Task){

  return this.http.put(

    `${this.apiUrl}/${task.id}`,

    task

  );

}

}