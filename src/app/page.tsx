"use client";

import { useEffect, useState } from "react";

const emojis = ["🎉", "🔥", "💪", "⭐", "🚀", "✨", "🎊", "👏", "🙌", "💯"];

function Confetti() {
  const [particles, setParticles] = useState<{ id: number; x: number; emoji: string; delay: number }[]>([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      delay: Math.random() * 3,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute text-3xl animate-fall"
          style={{
            left: `${p.x}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowMessage(true), 500);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden">
      <Confetti />
      
      {/* Animated Background Circles */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6">
        {/* Main Content */}
        <div className={`text-center transition-all duration-1000 ${showMessage ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          
          {/* Welcome Badge */}
          <div className="inline-block px-6 py-2 mb-8 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 backdrop-blur-sm">
            <span className="text-purple-300 font-medium">🌙 Late Night Special</span>
          </div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 animate-gradient">
              야근형님
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white">
            환영해요! 🎉
          </h2>

          {/* Message */}
          <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed">
            밤늦게까지 고생하시네요! 
            <br />
            <span className="text-purple-300">오늘도 화이팅입니다! 💪</span>
          </p>

          {/* Fun Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto mb-12">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/10">
              <div className="text-3xl md:text-4xl font-bold text-purple-400">∞</div>
              <div className="text-sm text-slate-400 mt-1">커피 잔</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/10">
              <div className="text-3xl md:text-4xl font-bold text-pink-400">100%</div>
              <div className="text-sm text-slate-400 mt-1">열정</div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/10">
              <div className="text-3xl md:text-4xl font-bold text-orange-400">MAX</div>
              <div className="text-sm text-slate-400 mt-1">집중력</div>
            </div>
          </div>

          {/* CTA Button */}
          <button 
            onClick={() => alert("야근형님 최고! 🔥")}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-full font-semibold text-lg transition-all transform hover:scale-105 shadow-lg shadow-purple-500/25"
          >
            오늘도 화이팅! 🚀
          </button>
        </div>

        {/* Footer */}
        <div className="absolute bottom-8 text-slate-500 text-sm">
          Made with 💜 for 야근형님
        </div>
      </div>
    </div>
  );
}
