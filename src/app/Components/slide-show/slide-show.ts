import { Component } from '@angular/core';

@Component({
  selector: 'app-slide-show',
  imports: [],
  templateUrl: './slide-show.html',
  styleUrl: './slide-show.css',
})
export class SlideShow {
  images: string[] = [
    'assets/Images/1.jpg',
    'assets/Images/2.jpg',
    'assets/Images/3.jpg',
    'assets/Images/4.jpg',
  ]
  currentIndex: number = 0;
 next(){
  if(this.currentIndex < this.images.length - 1){
    this.currentIndex++;
  } else {
    this.currentIndex = 0;
  }
 }
 previous(){
  if(this.currentIndex > 0){
    this.currentIndex--;
  } else {
    this.currentIndex = this.images.length - 1;
  }
 }
 goTo(index: number){
  this.currentIndex = index;
 }
 intervalId: any;
 start(){
   clearInterval(this.intervalId);
  this.intervalId = setInterval(() => {
    this.next();
  }, 2000);
 }
 stop(){
  clearInterval(this.intervalId);
 }
}
