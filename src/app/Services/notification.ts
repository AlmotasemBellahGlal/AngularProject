import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  message:string = '';

  visible:boolean = false;

  show(message:string){

    this.message = message;

    this.visible = true;

    setTimeout(() => {

      this.visible = false;

    },2500);

  }

}