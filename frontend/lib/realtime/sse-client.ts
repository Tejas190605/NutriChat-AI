export type RealtimeEvent =
  | { type: "MEAL_LOGGED"; data: any }
  | { type: "WEIGHT_UPDATED"; data: any }
  | { type: "AI_MESSAGE_RECEIVED"; data: any }
  | { type: "WHATSAPP_STATUS"; data: any };

export class RealtimeClient {
  private eventSource: EventSource | null = null;
  private listeners: Array<(event: RealtimeEvent) => void> = [];

  public connect(url = "/api/v1/realtime/stream") {
    if (typeof window === "undefined" || !("EventSource" in window)) return;

    try {
      this.eventSource = new EventSource(url);
      this.eventSource.onmessage = (e) => {
        try {
          const parsed: RealtimeEvent = JSON.parse(e.data);
          this.notify(parsed);
        } catch {}
      };
      this.eventSource.onerror = () => {
        this.disconnect();
      };
    } catch {}
  }

  public subscribe(callback: (event: RealtimeEvent) => void) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
    };
  }

  private notify(event: RealtimeEvent) {
    this.listeners.forEach((l) => l(event));
  }

  public disconnect() {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
  }
}

export const realtimeClient = new RealtimeClient();
