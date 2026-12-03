import { NutriChatOfflineDB } from "./indexeddb";
import { mealsService } from "@/services/meals.service";
import { settingsService } from "@/services/settings.service";

export class SyncEngine {
  private static isSyncing = false;

  public static init() {
    if (typeof window !== "undefined") {
      window.addEventListener("online", () => {
        console.log("Device reconnected to network. Triggering background sync replay...");
        this.processQueue();
      });
    }
  }

  public static async processQueue(): Promise<number> {
    if (this.isSyncing) return 0;
    this.isSyncing = true;

    try {
      const mutations = await NutriChatOfflineDB.getPendingMutations();
      let processedCount = 0;

      for (const m of mutations) {
        try {
          if (m.type === "LOG_MEAL") {
            await mealsService.logMeal(m.payload);
          } else if (m.type === "UPDATE_PROFILE") {
            await settingsService.updateProfile(m.payload);
          }
          await NutriChatOfflineDB.removeMutation(m.id);
          processedCount++;
        } catch (err) {
          console.error(`Failed to replay mutation ${m.id}:`, err);
        }
      }

      this.isSyncing = false;
      return processedCount;
    } catch (err) {
      this.isSyncing = false;
      console.error("Error during offline queue sync execution:", err);
      return 0;
    }
  }
}
