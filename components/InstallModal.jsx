
export default function InstallModal({ isOpen, onClose, onInstall, isIOS }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg max-w-sm w-[90%] text-center animate-fadeIn">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          Install SchoolMummy
        </h2>

        {isIOS ? (
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            To install SchoolMummy on your iPhone or iPad: <br />
            1. Tap the <strong>Share</strong> icon in Safari <br />
            2. Select <strong>Add to Home Screen</strong>
          </p>
        ) : (
          <p className="mb-4 text-gray-700 dark:text-gray-300">
            Install SchoolMummy for a faster, app-like experience.
          </p>
        )}

        <div className="flex justify-center gap-4">
          {!isIOS && (
            <button
              onClick={onInstall}
              className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700 transition"
            >
              Install
            </button>
          )}

          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 text-gray-900 rounded shadow hover:bg-gray-400 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
