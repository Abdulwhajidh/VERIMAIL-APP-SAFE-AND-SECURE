
import { GoogleGenAI, Type } from "@google/genai";
import { EmailMessage } from "../types";

export interface SecurityAnalysis {
  riskScore: number;
  threatLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  summary: string;
  findings: string[];
  verdict: string;
}

export const analyzeEmailSecurity = async (email: EmailMessage): Promise<SecurityAnalysis> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Perform a deep forensic security audit on this email.
    
    Email Subject: ${email.subject}
    Sender: ${email.senderName} (${email.senderEmail})
    Verification Status: ${email.isVerified ? 'VERIFIED BY TRUSTED SOURCE' : 'UNVERIFIED SENDER'}
    Body Content: ${email.body}
    
    Analyze for:
    1. Risk Score (0-100, where 100 is most dangerous)
    2. Threat Level (LOW, MEDIUM, HIGH, CRITICAL)
    3. Sentiment analysis (e.g., False Urgency, Threatening, Normal)
    4. Technical indicators (Domain spoofing probability, suspicious patterns)
    
    If verified, confirm the trust chain from ${email.orgDetails?.name || 'the official sender'}.
    If unverified, identify the specific social engineering tactics used.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.NUMBER, description: 'Safety score from 0-100' },
            threatLevel: { type: Type.STRING, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] },
            summary: { type: Type.STRING },
            findings: { type: Type.ARRAY, items: { type: Type.STRING } },
            verdict: { type: Type.STRING }
          },
          required: ['riskScore', 'threatLevel', 'summary', 'findings', 'verdict']
        }
      }
    });

    return JSON.parse(response.text || '{}') as SecurityAnalysis;
  } catch (error) {
    console.error("Security Analysis Error:", error);
    // Fallback object
    return {
      riskScore: email.isVerified ? 5 : 85,
      threatLevel: email.isVerified ? 'LOW' : 'HIGH',
      summary: "Automated analysis failed. Manual review recommended based on verification status.",
      findings: [email.isVerified ? "Trusted sender cryptographic signature present." : "No cryptographic verification found."],
      verdict: email.isVerified ? "Safe to proceed." : "Caution: Possible phishing attempt."
    };
  }
};
