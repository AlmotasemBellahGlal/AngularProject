import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './Components/Header/header';
import { Footer } from './Components/Footer/footer';
import { Notification } from './Components/notification/notification';
import { Loading } from './Components/loading/loading';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Notification, RouterOutlet, Loading],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {}
