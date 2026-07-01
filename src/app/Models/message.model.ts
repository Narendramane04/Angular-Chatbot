export interface ResponseMessage {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}