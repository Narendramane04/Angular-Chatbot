
import { ResponseMessage } from '../Models/message.model';
import { EventEmitter, Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom, Subject } from 'rxjs';
import { environment } from '../environment/environment';

@Injectable({
    providedIn: 'root'
})
export class ChatService {
    public historymessages: ResponseMessage[] = [];
    public messages: ResponseMessage[] = [];
    private apiKey: string = environment.AngularChatBotKey;
    public invokeRes$ = new Subject<string[]>();
    public responseMessage : string[] = [];
    public isThinking : boolean = false;
    public isNewChat$ : Subject<boolean> = new Subject<boolean>();
    public historyMessagesupdated$: Subject<boolean> = new Subject<boolean>();

    constructor(private httpClient: HttpClient) {}

    sendMessage(text: string) {

        if (!text.trim()) return;
        this.historymessages.push({
            id: Date.now(),
            text: text,
            sender: 'user',
            timestamp: new Date()
        });
        console.log({ messages: this.historymessages });
        this.historyMessagesupdated$.next(true);
        this.sendDataToGemini(text);
    }

    async sendDataToGemini(text: string) {
        const url = `${environment.GeminiApiUrl}${this.apiKey}`;
        const headers = new HttpHeaders({
            'Content-Type': 'application/json'
        });
        const body = {
            contents: [
                {
                    parts: [
                        {
                            text: text
                        }
                    ]
                }
            ],
            generationConfig: {
                maxOutputTokens: 10000
            }
        };

        try {
            const response: any = await firstValueFrom(this.httpClient.post(url, body, { headers }));
            const aiResponseText = response?.candidates?.[0]?.content?.parts?.[0]?.text ?? 'No response from AI.';
            this.responseMessage.push(aiResponseText);
            this.invokeRes$.next(this.responseMessage);
        } catch (error) {
            console.error('Error sending data to Gemini API:', error);
            this.responseMessage.push('Error: Unable to get response from AI.'+error);
            this.invokeRes$.next(this.responseMessage);
            this.isThinking = false; // Set isThinking to false in case of error
        }
    }
    
}
