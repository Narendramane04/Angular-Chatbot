import { ChangeDetectorRef, Component } from '@angular/core';
import { ChatInput } from '../chat-input/chat-input';
import { CommonModule } from '@angular/common';
import { ChatService } from '../../services/chatService';


@Component({
  selector: 'app-chat-window',
  imports: [ChatInput, CommonModule],
  templateUrl: './chat-window.html',
  styleUrl: './chat-window.scss',
})
export class ChatWindow {
  constructor(public chatService: ChatService, private cdr: ChangeDetectorRef) {}
  latestResponse: string[] = [];
  inputMessages: string[] = [];
  
  ngOnInit() {
    this.chatService.invokeRes$.subscribe((data: string[]) => {
      this.latestResponse = data;
      console.log(this.inputMessages);
      this.chatService.isThinking = false; // Set isThinking to false when a response is received 
      this.cdr.detectChanges(); // Trigger change detection to update the view
    });

    this.chatService.isNewChat$.subscribe((isNewChat: boolean) => {
      if (isNewChat) {
        this.latestResponse = [];
        this.inputMessages = [];
        console.log('New chat started, clearing messages');
        this.cdr.detectChanges(); // Trigger change detection to update the view
      }
    });
  }

  inputfromChild(data: string) {
    console.log('Received input from child:', data);
    this.inputMessages.push(data);
  }
 
}
