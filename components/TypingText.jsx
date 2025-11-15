
export default function TypingText ({ text, duration = 3 }) {
  return (
    <div
      className="overflow-hidden inline-block relative border-r-2 border-black animate-typing animate-blink text-lg font-mono"
      style={{
        '--steps': text.length,
        '--duration': `${duration}s`,
        maxWidth: '100%',
      }}
    >
      {text}
    </div>
  );
};
