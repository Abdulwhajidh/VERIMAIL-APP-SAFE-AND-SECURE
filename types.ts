
export interface Organization {
  id: string;
  name: string;
  domain: string;
  logo: string;
  verifiedAt: string;
  status: 'active' | 'pending' | 'revoked';
}

export interface VerificationKey {
  id: string;
  orgId: string;
  employeeName: string;
  employeeEmail: string;
  keyHash: string;
  createdAt: string;
  expiresAt: string;
}

export interface EmailMessage {
  id: string;
  senderName: string;
  senderEmail: string;
  recipientEmail: string;
  subject: string;
  body: string;
  timestamp: string;
  verificationKey?: string;
  isVerified?: boolean;
  orgDetails?: Organization;
  isEncrypted?: boolean;
}

export type AppView = 'LANDING' | 'ORG_DASHBOARD' | 'MAILBOX' | 'REGISTRATION' | 'COMPOSE' | 'SECURITY_CENTER';
