// src/types/message.ts

export type Message = {
  id: string;
  caseId: string;
  senderId: string;
  senderName: string;
  text: string;
  createdAt: number; // timestamp (ms)
};
