export function registerServiceWorker() {
  if (typeof window !== "undefined" && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          console.log("ServiceWorker registration successful with scope: ", reg.scope);
        })
        .catch((err) => {
          console.error("ServiceWorker registration failed: ", err);
        });
    });
  }
}
