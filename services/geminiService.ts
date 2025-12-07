import { GoogleGenAI } from "@google/genai";
import { Transaction, Alert } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateAuditInsight = async (
  transactions: Transaction[],
  alerts: Alert[]
): Promise<string> => {
  try {
    const ai = getClient();
    
    // Prepare a summary of the data for the model
    const highRiskAlerts = alerts.filter(a => a.severity === 'HIGH' && !a.isResolved);
    const criticalTransactions = transactions.filter(t => t.anomalyScore < -0.5);

    const prompt = `
      Act as a Senior Internal Auditor. Analyze the following summary of a Continuous Auditing system.
      
      Current Context:
      - ${highRiskAlerts.length} Active High-Severity Alerts.
      - ${criticalTransactions.length} Transactions flagged by Isolation Forest (Anomaly Score < -0.5).

      Specific High Risk Items:
      ${highRiskAlerts.map(a => `- [${a.type}] ${a.message}`).join('\n')}

      Critical Transactions Data:
      ${JSON.stringify(criticalTransactions.map(t => ({
        id: t.id,
        value: t.realValueUSD,
        budget: t.budgetPaguUSD,
        users: `${t.approvingUser}/${t.receivingUser}`,
        desc: t.description
      })))}

      Provide a concise executive summary (max 3 sentences) focusing on the most critical risks (Segregation of Duties, Fraud, or Asset Loss) and recommend 2 immediate actions for the auditor.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Unable to generate insight at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI Insight unavailable. Please check API Key configuration.";
  }
};