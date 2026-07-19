import { Component } from '@angular/core';
import { LoadingService } from '../../Services/loading';

@Component({
  selector:'app-loading',
  templateUrl:'./loading.html',
  styleUrl:'./loading.css'
})
export class Loading {

  constructor(
    public loadingService:LoadingService
  ){}

}