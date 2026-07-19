import { Component } from '@angular/core';
import { Inputs } from "../TaskInput/inputs";

@Component({
  selector: 'app-form',
  imports: [Inputs],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {}
