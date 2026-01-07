import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent {
  userMessage = '';
  messages: any[] = [];

  constructor(private http: HttpClient) {}

  sendMessage() {
    if (!this.userMessage.trim()) return;

    this.messages.push({ from: 'user', text: this.userMessage });

    this.http.post<any>('http://localhost:4000/api/chat', {
      message: this.userMessage
    }).subscribe(res => {
      this.messages.push({ from: 'ai', text: res.reply });
    });

    this.userMessage = '';
  }
}