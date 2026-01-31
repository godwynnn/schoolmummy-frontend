import { CheckCircle, Download } from "lucide-react";
import Button from "./Button";

export default function InstallModal({ isOpen, onClose, onInstall, isIOS }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      {/* Card */}
      <div
        className={`bg-white  p-4 flex flex-col items-center justify-center
          pointer-events-auto
          fixed w-full  md:max-w-[400px]
       
          rounded-t-4xl md:rounded-xl
          shadow-2xl
          transition-transform duration-300 ease-out
          
          /* Mobile */
          bottom-0 left-0 right-0
          animate-slide-up
          
          /* Desktop */
          md:bottom-auto md:left-auto md:right-6 md:top-6
          md:animate-slide-down
        `}
      >
        {/* Icon */}
        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-2">
          <img
            src="/images/icon-192.png"
            alt="SchoolMummy"
            className="w-10 h-10"
          />
        </div>

        {/* Headline */}
        <h2 className="text-[#0e1b18] dark:text-white text-xl font-bold text-center mb-3">
          Install SchoolMummy for a Better Experience
        </h2>

        {/* Body */}
        {isIOS ? (
          <p className="text-[#4e6b66] dark:text-gray-400 text-sm leading-relaxed mb-6">
            To install on iPhone or iPad:
            <br />
            1. Tap <strong>Share</strong> in Safari
            <br />
            2. Select <strong>Add to Home Screen</strong>
          </p>
        ) : (
          <p className="text-[#4e6b66] dark:text-gray-400 text-sm text-center leading-relaxed mb-6">
            Access your child’s progress faster, get real-time notifications,
            and work offline seamlessly.
          </p>
        )}

        {/* Benefits */}
        <div className="space-y-3 mb-6">
          {[
            "Instant access from your home screen",
            "Real-time school notifications",
            "Works offline after first load",
          ].map((text) => (
            <div key={text} className="flex items-center gap-3">
              <CheckCircle size={15} className="text-teal-400" />
              <p className="text-sm text-[#0e1b18] dark:text-gray-200">
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col items-center gap-3">
          {!isIOS && (
            <Button onClick={onInstall} Icon={Download} text={"Install app"} />
          )}

          <button
            onClick={onClose}
            className="w-full cursor-pointer text-[#4e6b66] dark:text-gray-400 py-2 text-sm font-semibold hover:underline"
          >
            Not now, continue in browser
          </button>
        </div>
      </div>
    </div>
  );
}
