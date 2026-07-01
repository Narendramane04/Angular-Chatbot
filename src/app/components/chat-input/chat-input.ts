import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../services/chatService';

@Component({
  selector: 'app-chat-input',
  imports: [FormsModule],
  templateUrl: './chat-input.html',
  styleUrl: './chat-input.scss',
})

export class ChatInput {
  constructor(private chatService: ChatService) {}
  message: string = '';
  messages: string[] = [];
  @Output() inputMessage = new EventEmitter<string>();
  
   send() {    
    if (!this.message.trim()) return;
    this.messages.push(this.message);
    this.chatService.isThinking = true; // Set isThinking to true when sending a message
    this.chatService.sendMessage(this.message);
    this.inputMessage.emit(this.message);
    this.message = '';
  }
}
