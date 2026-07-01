import { ChangeDetectorRef, Component } from '@angular/core';
import { ChatService } from '../../services/chatService';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  constructor(public chatService: ChatService, private cdr: ChangeDetectorRef) {}
  
  ngOnInit() {
    this.chatService.historyMessagesupdated$.subscribe(() => {
      this.cdr.detectChanges();
    });
  }

  newChat() {
    this.chatService.responseMessage = [];
    this.chatService.isNewChat$.next(true);
  }
}
