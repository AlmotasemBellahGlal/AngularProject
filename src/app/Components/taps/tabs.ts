import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-tabs',
  imports: [],
  templateUrl: './tabs.html',
  styleUrl: './tabs.css',
})
export class Tabs {
   selectedTab:string = 'all';

  @Output()
  tabChanged = new EventEmitter<string>();

  selectTab(tab:string){

    this.selectedTab = tab;

    this.tabChanged.emit(tab);

  }
}
