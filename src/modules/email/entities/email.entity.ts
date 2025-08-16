export interface EmailEntity {
  id: string;
  to: string;
  subject: string;
  body: string;
  status: 'pending' | 'sent' | 'failed';
  createdAt: Date;
  sentAt?: Date;
  failedAt?: Date;
  errorDetails?: string;
  attempts: number;
  maxAttempts: number;
}
