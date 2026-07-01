import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './components/sidebar/sidebar';
import { ChatWindow } from './components/chat-window/chat-window';
// import { Message } from './components/message/message';
// import { ChatInput} from './components/chat-input/chat-input';
@Component({
  selector: 'app-root',
  imports: [Sidebar, ChatWindow],
  templateUrl: './app.html',
  styleUrls: ['./app.scss']
})
export class App {
  protected readonly title = signal('angular-chatbot');
}
