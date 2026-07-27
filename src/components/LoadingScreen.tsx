import { useState, useEffect } from "react";

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [loadingText, setLoadingText] = useState("");
  
  const texts = [
    "Initializing portfolio...",
    "Loading projects...", 
    "Connecting to the matrix...",
    "Compiling skills...",
    "Ready to showcase!"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + Math.random() * 15;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return next;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const textIndex = Math.floor((progress / 100) * texts.length);
    if (textIndex < texts.length) {
      setLoadingText(texts[textIndex]);
    }
  }, [progress, texts]);

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-neon-cyan/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-neon-green/5 rounded-full blur-3xl animate-pulse-slow"></div>
      </div>

      {/* Matrix Rain Effect */}
      <div className="absolute inset-0 overflow-hidden opacity-10">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-neon-cyan text-xs font-mono animate-matrix-rain"
            style={{
              left: `${i * 7}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${2 + (i % 3)}s`
            }}
          >
            {[...Array(15)].map((_, j) => (
              <div key={j} className="block">
                {Math.random() > 0.5 ? "1" : "0"}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="text-center z-10 max-w-md mx-auto px-6">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-6xl font-bold mb-2">
            <span className="text-gradient">W</span>
            <span className="text-foreground">A</span>
          </h1>
          <p className="text-neon-cyan font-medium">WAHIB ALI</p>
        </div>

        {/* Loading Text */}
        <div className="mb-8">
          <p className="text-lg font-mono text-neon-purple animate-pulse">
            {loadingText}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="relative">
          <div className="w-full h-2 bg-muted/30 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-green transition-all duration-300 ease-out neon-glow"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 text-sm text-muted-foreground font-mono">
            {Math.round(progress)}%
          </div>
        </div>

        {/* Spinning Elements */}
        <div className="flex justify-center mt-8 space-x-4">
          <div className="w-3 h-3 bg-neon-cyan rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-neon-purple rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
          <div className="w-3 h-3 bg-neon-green rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;