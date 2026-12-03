import apiClient from "@/lib/api/axios";
import { Conversation, ChatMessage, PromptTemplate, ModelUsage } from "@/types/ai";

export const aiService = {
  getConversations: async (): Promise<Conversation[]> => {
    const response = await apiClient.get("/ai/conversations");
    return Array.isArray(response.data) ? response.data : [];
  },

  getConversationHistory: async (conversationId: string): Promise<ChatMessage[]> => {
    const response = await apiClient.get("/ai/history", { params: { conversation_id: conversationId } });
    return Array.isArray(response.data) ? response.data : [];
  },

  sendMessage: async (conversationId: string, message: string): Promise<{ reply: string }> => {
    const response = await apiClient.post("/ai/chat", { conversation_id: conversationId, message });
    return response.data;
  },

  getPromptTemplates: async (): Promise<PromptTemplate[]> => {
    return [];
  },

  getModelUsage: async (): Promise<ModelUsage[]> => {
    return [];
  },
};
