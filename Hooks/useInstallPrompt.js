import { useEffect, useState } from "react";

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

useEffect(() => {
  // Detect iOS
  const ios = (() => {
    const ua = window.navigator.userAgent;
    const platform = window.navigator.platform;
    if (/iPad|iPhone|iPod/.test(platform)) return true;
    if (platform === "MacIntel" && navigator.maxTouchPoints > 1) return true;
    return false;
  })();

  setIsIOS(ios);

  // Detect if app is already installed
  setIsInstalled(
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true
  );

  // Capture Android install prompt
  const handler = (e) => {
    e.preventDefault();
    setDeferredPrompt(e);
  };
  window.addEventListener("beforeinstallprompt", handler);

  return () => window.removeEventListener("beforeinstallprompt", handler);
}, []);


  const installApp = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    return choice.outcome; // "accepted" or "dismissed"
  };

  // Show install UI only if not installed
  const canInstall = !isInstalled && (deferredPrompt || isIOS);

  return { installApp, canInstall, isIOS };
}
