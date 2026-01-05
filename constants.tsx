
import { Organization, EmailMessage } from './types';
import CryptoJS from 'crypto-js';

export const MOCK_ORGS: Organization[] = [
  {
    id: 'org_1',
    name: 'Google Cloud',
    domain: 'google.com',
    logo: 'https://www.gstatic.com/images/branding/product/2x/google_cloud_64dp.png',
    verifiedAt: '2023-01-15',
    status: 'active'
  },
  {
    id: 'org_2',
    name: 'Microsoft Corp',
    domain: 'microsoft.com',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
    verifiedAt: '2023-03-20',
    status: 'active'
  },
  {
    id: 'org_3',
    name: 'Stanford University',
    domain: 'stanford.edu',
    logo: 'https://identity.stanford.edu/wp-content/uploads/sites/3/2020/07/block-s-right.png',
    verifiedAt: '2023-05-10',
    status: 'pending'
  },
  {
    id: 'org_4',
    name: 'GitHub Inc',
    domain: 'github.com',
    logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
    verifiedAt: '2023-02-12',
    status: 'active'
  },
  {
    id: 'org_5',
    name: 'Unknown Entity',
    domain: 'unverified-sender.biz',
    logo: 'https://www.svgrepo.com/show/447814/question-mark-circle.svg',
    verifiedAt: '2024-01-01',
    status: 'revoked'
  },
  {
    id: 'org_6',
    name: 'Apple Security',
    domain: 'apple.com',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
    verifiedAt: '2023-06-18',
    status: 'active'
  }
];

// Pre-encrypted body for the demo email
// Password is "SECURE-PASS-2024"
const demoEncryptedBody = CryptoJS.AES.encrypt(
  "This is a highly confidential security briefing regarding our upcoming infrastructure migration. The primary maintenance window is scheduled for Saturday at 02:00 UTC. Please ensure all regional leads are notified via secure voice channels only.", 
  "SECURE-PASS-2024"
).toString();

export const INITIAL_EMAILS: EmailMessage[] = [
  {
    id: 'em_encrypt_demo',
    senderName: 'GitHub Security Operations',
    senderEmail: 'sec-ops@github.com',
    recipientEmail: 'user@example.com',
    subject: 'CONFIDENTIAL: Q3 Infrastructure Briefing',
    body: demoEncryptedBody,
    timestamp: new Date().toISOString(),
    isVerified: true,
    isEncrypted: true,
    verificationKey: 'VERIFY_KEY_GH_OPS_882',
    orgDetails: MOCK_ORGS[3]
  },
  {
    id: 'em_1',
    senderName: 'Google Cloud Billing',
    senderEmail: 'billing@google.com',
    recipientEmail: 'user@example.com',
    subject: 'Your Google Cloud Invoice is Ready',
    body: 'Hello, your monthly invoice for October is now available in your dashboard. Please review it at your earliest convenience to ensure continued service without interruption. You can download the PDF version from the billing console.',
    timestamp: '2024-05-20T10:30:00Z',
    verificationKey: 'VERIFY_KEY_G123_INV_2024_OCT',
    isVerified: true,
    orgDetails: MOCK_ORGS[0]
  },
  {
    id: 'em_4',
    senderName: 'GitHub Support',
    senderEmail: 'support@github.com',
    recipientEmail: 'user@example.com',
    subject: '[GitHub] A new personal access token was created',
    body: 'A personal access token (classic) was recently added to your account. If you did not create this token, please visit your account settings to revoke it immediately and secure your account.',
    timestamp: '2024-05-20T12:45:00Z',
    verificationKey: 'VERIFY_KEY_GH_SEC_9921',
    isVerified: true,
    orgDetails: MOCK_ORGS[3]
  },
  {
    id: 'em_2',
    senderName: 'Microsoft Security',
    senderEmail: 'security@microsoft.com',
    recipientEmail: 'user@example.com',
    subject: 'Unusual sign-in activity detected',
    body: 'We noticed a login to your account from a new device in London, UK. This device is running an unknown browser version. If this was not you, please use the secure link in your dashboard to lock your account and verify your identity.',
    timestamp: '2024-05-20T09:15:00Z',
    verificationKey: 'VERIFY_KEY_M456_ALERT_SYS',
    isVerified: true,
    orgDetails: MOCK_ORGS[1]
  },
  {
    id: 'em_3',
    senderName: 'Account Support',
    senderEmail: 'support@account-verify-service.co',
    recipientEmail: 'user@example.com',
    subject: 'URGENT: Your account will be suspended',
    body: 'Your account payment method has failed. To avoid service interruption, click here to update your billing details: http://suspicious-link.net/login. Failure to act within 24 hours will result in permanent account closure.',
    timestamp: '2024-05-20T11:00:00Z',
    isVerified: false
  },
  {
    id: 'em_7',
    senderName: 'Stanford Registrar',
    senderEmail: 'registrar@stanford.edu',
    recipientEmail: 'user@example.com',
    subject: 'Official Transcript Request Processed',
    body: 'Your request for an official academic transcript has been processed and sent to the specified recipient. You can track the status of your request through the student portal under the Academics tab.',
    timestamp: '2024-05-19T15:30:00Z',
    verificationKey: 'VERIFY_KEY_STAN_EDU_TRANS',
    isVerified: true,
    orgDetails: MOCK_ORGS[2]
  }
];
