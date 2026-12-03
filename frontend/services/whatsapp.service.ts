import apiClient from "@/lib/api/axios";
import { WhatsAppSession, WebhookActivity, WhatsAppMessageLog } from "@/types/whatsapp";

export const whatsappService = {
  getSessions: async (): Promise<WhatsAppSession[]> => {
    const response = await apiClient.get("/whatsapp/admin/sessions");
    const sessions = Array.isArray(response.data?.sessions) ? response.data.sessions : [];
    return sessions.map((s: any, idx: number) => ({
      id: `ws-${idx + 1}`,
      wa_id: s.phone_masked || "***",
      phone_number: s.phone_masked || "***",
      user_name: "WhatsApp Session",
      onboarding_state: s.state || "UNKNOWN",
      last_interaction: new Date().toISOString(),
      message_count: 0,
    }));
  },

  getWebhookActivities: async (): Promise<WebhookActivity[]> => {
    const response = await apiClient.get("/whatsapp/admin/health");
    const payloads = Array.isArray(response.data?.payloads) ? response.data.payloads : [];
    return payloads.map((raw: string, idx: number) => ({
      id: `wh-${idx + 1}`,
      message_id: `event-${idx + 1}`,
      event_type: "messages",
      sender_wa_id: "redacted",
      timestamp: new Date().toISOString(),
      status: raw ? "processed" : "unknown",
    }));
  },

  getMessageLogs: async (): Promise<WhatsAppMessageLog[]> => {
    return [];
  },
};
