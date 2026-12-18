import { ref } from "vue";
import { defineStore } from "pinia";

import { bzr } from "@/bazaar";

const DISMISSED = "battleship_push_dismissed";

/** Push notifications for challenges and turns on this device */
export const usePushStore = defineStore("push", () => {
  const supported = bzr.notifications.push.supported();
  /** Whether this device gets the user's pushes; null until checked */
  const enabled = ref(null as null | boolean);
  const dismissed = ref(localStorage.getItem(DISMISSED) === "1");
  const busy = ref(false);
  const error = ref("");

  async function check() {
    if (!supported) return;
    enabled.value = await bzr.notifications.push.enabled();
  }

  async function run(f: () => Promise<void>) {
    busy.value = true;
    error.value = "";
    try {
      await f();
    } catch (e) {
      error.value =
        Notification.permission === "denied"
          ? "Notifications are blocked for Battleship in your browser's settings."
          : "Couldn't turn on notifications.";
      console.error("Push:", e);
    } finally {
      busy.value = false;
    }
  }

  // From a click: browsers only ask for permission then
  const enable = () =>
    run(async () => {
      await bzr.notifications.push.enable();
      enabled.value = true;
    });

  const disable = () =>
    run(async () => {
      await bzr.notifications.push.disable();
      enabled.value = false;
    });

  function dismiss() {
    localStorage.setItem(DISMISSED, "1");
    dismissed.value = true;
  }

  return {
    supported,
    enabled,
    dismissed,
    busy,
    error,
    check,
    enable,
    disable,
    dismiss,
  };
});
