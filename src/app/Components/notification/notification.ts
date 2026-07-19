import { Component } from '@angular/core';
import { NotificationService } from '../../Services/notification';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.html',
  styleUrl: './notification.css'
})
export class Notification {

  constructor(
    public notificationService:NotificationService
  ){}

}