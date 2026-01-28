import { useInstallPrompt } from "../Hooks/useInstallPrompt";

export default function InstallButton() {
  const { install, canInstall } = useInstallPrompt();
  return (
    <div>
      {canInstall && (
        <button
          onClick={install}
          className="bg-black text-white hover:bg-black/10"
        >
          Add to Home Screen
        </button>
      )}
    </div>
  );
}
