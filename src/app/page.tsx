"use client";

import { useEffect, useState, useCallback } from "react";

const confettiEmojis = ["🎉", "🎊", "⭐", "✨", "🌟", "💫", "🎈", "🥳", "🙌", "👏"];

function generateParticles() {
  return Array.from({ length: 60 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    emoji: confettiEmojis[Math.floor(Math.random() * confettiEmojis.length)],
    delay: Math.random() * 4,
    duration: 3 + Math.random() * 3,
    size: 16 + Math.random() * 24,
  }));
}

function Confetti() {
  const [particles] = useState(generateParticles);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-confetti"
          style={{
            left: `${p.x}%`,
            top: `-50px`,
            fontSize: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        >
          {p.emoji}
        </div>
      ))}
    </div>
  );
}

function WelcomeCard({ name, nickname, description, traits, emoji, color, delay }: { name: string; nickname: string; description: string; traits: string[]; emoji: string; color: string; delay: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);

  const handleClick = () => {
    setIsClicked(true);
    setTimeout(() => setIsClicked(false), 500);
  };

  return (
    <div
      className={`glass-card rounded-3xl p-8 w-full max-w-md transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"} ${isClicked ? "animate-bounce-in" : ""}`}
      onClick={handleClick}
    >
      <div className={`text-6xl mb-4 ${isClicked ? "animate-wiggle" : ""}`}>
        {emoji}
      </div>
      <h3 className={`text-3xl font-bold mb-2 bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
        {name}
      </h3>
      <p className={`text-lg font-semibold mb-4 ${isClicked ? "animate-shake" : ""}`}>
        &ldquo;{nickname}&rdquo;
      </p>
      <p className="text-slate-300 mb-6 leading-relaxed">
        {description}
      </p>
      <div className="flex flex-wrap gap-2">
        {traits.map((trait, i) => (
          <span key={i} className="px-3 py-1 bg-white/10 rounded-full text-sm text-slate-200">
            {trait}
          </span>
        ))}
      </div>
    </div>
  );
}

function ExpectationCard({ title, description, icon }: { title: string; description: string; icon: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`glass-card rounded-2xl p-6 transition-all duration-300 cursor-pointer ${isHovered ? "scale-105 border-emerald-500/50" : ""}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`text-4xl mb-3 ${isHovered ? "animate-float" : ""}`}>
        {icon}
      </div>
      <h4 className="text-xl font-bold mb-2 text-white">{title}</h4>
      <p className="text-slate-400">{description}</p>
    </div>
  );
}

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [easterEgg, setEasterEgg] = useState<string | null>(null);
  const [clickCount, setClickCount] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const triggerEasterEgg = useCallback(() => {
    const eggs = [
      "🚀 희준이 로켓启动了!",
      "⚡ 오형의 썬더볼 충전중...",
      "🎮 비밀 모드 해제!",
      "🔥燃烧吧! 열정!",
      "💎 드디어 찾았다! 비밀 쿠키",
    ];
    setEasterEgg(eggs[Math.floor(Math.random() * eggs.length)]);
    setClickCount((c) => c + 1);
    
    if (clickCount >= 5) {
      setShowSecret(true);
    }

    setTimeout(() => setEasterEgg(null), 2000);
  }, [clickCount]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 text-white overflow-hidden">
      <Confetti />

      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-emerald-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-teal-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-green-600/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="relative z-10 px-4 py-12 md:py-20">
        <div className={`max-w-6xl mx-auto transition-all duration-1000 ${showContent ? "opacity-100" : "opacity-0"}`}>

          {/* Hero Section */}
          <section className="text-center mb-20 md:mb-32">
            <div className="inline-block px-6 py-3 mb-8 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 glass animate-pulse-glow">
              <span className="text-xl md:text-2xl">🎉</span>
              <span className="ml-2 text-emerald-300 font-semibold text-lg md:text-xl">새로운 팀원 합류!</span>
              <span className="ml-2 text-xl md:text-2xl">🎉</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 animate-gradient">
                환영합니다!
              </span>
            </h1>

            <p className="text-xl md:text-2xl lg:text-3xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-8">
              두 명의 뛰어난 인재가 우리 팀에 합류했습니다
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={triggerEasterEgg}
                className="px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/30 active:scale-95"
              >
                🎊 축하하기
              </button>
              <button
                onClick={() => setShowSecret(!showSecret)}
                className="px-8 py-4 bg-white/10 hover:bg-white/20 rounded-full font-semibold text-lg transition-all border border-white/20"
              >
                🤫 비밀 보기
              </button>
            </div>

            {easterEgg && (
              <div className="mt-6 text-2xl md:text-3xl font-bold text-yellow-400 animate-bounce-in">
                {easterEgg}
              </div>
            )}

            {showSecret && (
              <div className="mt-6 glass-card rounded-2xl p-6 max-w-md mx-auto animate-slide-up">
                <p className="text-xl text-slate-300">
                  🤖 이 사이트는 순수 CSS 애니메이션으로 만들어졌습니다!
                </p>
                <p className="text-lg text-emerald-400 mt-2">
                  Next.js + Tailwind CSS v4 = ❤️
                </p>
              </div>
            )}
          </section>

          {/* Welcome Cards Section */}
          <section className="mb-20 md:mb-32">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                팀원을 소개합니다
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center">
              <WelcomeCard
                name="희준"
                nickname="코딩 마에스트로"
                description="버그를消灭하는 게 취미인 개발자. 어떤难题이든 해결하는 모습을 보면 감탄이 나온다!"
                traits={["💻 백엔드", "🔥 열정적", "🎯 목표지향적", "☕ 커피爱者"]}
                emoji="🦸"
                color="from-blue-400 to-cyan-400"
                delay={500}
              />
              <WelcomeCard
                name="오형"
                nickname="아이디어 뱅크"
                description="创意적인 생각을 맑은 물처럼湧き出させる 기획자. 팀의 분위기 메이커이자 분위기リーダー!"
                traits={["💡 창의적", "🎨 디자인", "🌈 밝은 에너지", "📸 사진작가"]}
                emoji="🦊"
                color="from-orange-400 to-yellow-400"
                delay={800}
              />
            </div>
          </section>

          {/* Team Expectations Section */}
          <section className="mb-20 md:mb-32">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
              <span className="bg-gradient-to-r from-teal-400 to-green-400 bg-clip-text text-transparent">
                팀에서 기대하는 것들
              </span>
            </h2>
            <p className="text-slate-400 text-center mb-12 text-lg">(진지하게 작성한 게 아닙니다)</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <ExpectationCard
                title="커피 마스터"
                description="매일 아침 팀원들에게 커피를 내리는 센스"
                icon="☕"
              />
              <ExpectationCard
                title="밸런스 장인"
                description="일과 삶의 균형 잡기 (Work-Life-Balance)"
                icon="⚖️"
              />
              <ExpectationCard
                title="버그Hunter"
                description="Production 버그 발견 시 即시 대응"
                icon="🎯"
              />
              <ExpectationCard
                title="팀밥 리ーダー"
                description="매주美味しい 점심을率先해서 제안"
                icon="🍜"
              />
              <ExpectationCard
                title="마스코드"
                description="팀의 얼굴로서conference에서 멋진 发表"
                icon="🎤"
              />
              <ExpectationCard
                title="최고의 同僚"
                description="서로를尊重하고 지원하는 따뜻한 관계"
                icon="🤝"
              />
            </div>
          </section>

          {/* Fun Stats Section */}
          <section className="mb-20 md:mb-32">
            <div className="glass-card rounded-3xl p-8 md:p-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-white">
                🔮 합류 기념 수치
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-emerald-400">∞</div>
                  <div className="text-slate-400 mt-2">가능성</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-green-400">200%</div>
                  <div className="text-slate-400 mt-2">열정</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-teal-400">999+</div>
                  <div className="text-slate-400 mt-2">기대</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-cyan-400">1</div>
                  <div className="text-slate-400 mt-2">伟大的チーム</div>
                </div>
              </div>
            </div>
          </section>

          {/* Message Section */}
          <section className="text-center mb-20">
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                <span className="bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 bg-clip-text text-transparent">
                  함께 만들어요!
                </span>
              </h2>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
                희준이와 오형이의 합류로 우리 팀은 더욱 강해질 거예요!
                <br />
                <span className="text-emerald-400 font-semibold">새로운 도전을 함께 즐기며 성장해나가길 기대합니다!</span>
              </p>
              <div className="mt-8 text-4xl animate-float">
                🚀✨💪
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="text-center text-slate-500 pb-8">
            <p className="text-lg">Made with 💜 for Heejun & Ohyung</p>
            <p className="text-sm mt-2">© 2024 Our Amazing Team</p>
          </footer>
        </div>
      </div>
    </div>
  );
}
