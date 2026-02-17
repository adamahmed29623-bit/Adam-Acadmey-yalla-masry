"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Types ---
interface VideoResult {
  id: string;
  prompt: string;
  style: string;
  duration: string;
  status: "generating" | "ready" | "error";
  thumbnailUrl: string;
  createdAt: Date;
}

// --- Preset Styles ---
const VIDEO_STYLES = [
  { id: "pharaonic", label: "فرعوني ملكي", icon: "🏛️", desc: "مشاهد من مصر القديمة بأسلوب سينمائي" },
  { id: "cartoon", label: "كرتون تعليمي", icon: "🎨", desc: "رسوم متحركة ملونة للأطفال" },
  { id: "realistic", label: "واقعي", icon: "🎬", desc: "فيديو واقعي بجودة عالية" },
  { id: "anime", label: "أنمي", icon: "⚡", desc: "أسلوب الرسوم المتحركة اليابانية" },
  { id: "3d", label: "ثلاثي الأبعاد", icon: "🧊", desc: "تصميم ثلاثي الأبعاد متقدم" },
  { id: "watercolor", label: "ألوان مائية", icon: "🖌️", desc: "أسلوب الرسم بالألوان المائية" },
];

const DURATION_OPTIONS = [
  { value: "4", label: "4 ثواني" },
  { value: "8", label: "8 ثواني" },
  { value: "16", label: "16 ثانية" },
];

const PROMPT_SUGGESTIONS = [
  "نفرتيتي تمشي في معبد الكرنك عند غروب الشمس",
  "طفل مصري يتعلم الهيروغليفية مع قطة فرعونية",
  "رحلة عبر النيل في مركب فرعوني ذهبي",
  "أهرامات الجيزة تحت ضوء القمر مع النجوم",
  "حتشبسوت تقود جيشها في موكب ملكي",
  "سوق مصري قديم مليء بالألوان والحياة",
];

// --- Simulated thumbnail generator ---
function generateThumbnailGradient(style: string): string {
  const gradients: Record<string, string> = {
    pharaonic: "linear-gradient(135deg, #D4AF37 0%, #8B6914 50%, #2C1810 100%)",
    cartoon: "linear-gradient(135deg, #FF6B6B 0%, #FFE66D 50%, #4ECDC4 100%)",
    realistic: "linear-gradient(135deg, #2C3E50 0%, #3498DB 50%, #2980B9 100%)",
    anime: "linear-gradient(135deg, #FF61D2 0%, #FE9090 50%, #FFC796 100%)",
    "3d": "linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)",
    watercolor: "linear-gradient(135deg, #a8edea 0%, #fed6e3 50%, #d299c2 100%)",
  };
  return gradients[style] || gradients.pharaonic;
}

export default function AIVideosPage() {
  const [prompt, setPrompt] = useState("");
  const [selectedStyle, setSelectedStyle] = useState("pharaonic");
  const [selectedDuration, setSelectedDuration] = useState("4");
  const [isGenerating, setIsGenerating] = useState(false);
  const [videos, setVideos] = useState<VideoResult[]>([]);
  const [activeTab, setActiveTab] = useState<"create" | "gallery">("create");

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);

    const newVideo: VideoResult = {
      id: Date.now().toString(),
      prompt: prompt.trim(),
      style: selectedStyle,
      duration: selectedDuration,
      status: "generating",
      thumbnailUrl: "",
      createdAt: new Date(),
    };

    setVideos((prev) => [newVideo, ...prev]);

    // Simulate AI generation delay
    await new Promise((resolve) => setTimeout(resolve, 4000));

    setVideos((prev) =>
      prev.map((v) =>
        v.id === newVideo.id
          ? { ...v, status: "ready" as const, thumbnailUrl: generateThumbnailGradient(selectedStyle) }
          : v
      )
    );

    setIsGenerating(false);
    setPrompt("");
    setActiveTab("gallery");
  };

  const handleSuggestionClick = (suggestion: string) => {
    setPrompt(suggestion);
  };

  return (
    <div className="min-h-screen bg-[#05050a] text-white" style={{ fontFamily: "'Cairo', 'Amiri', serif" }}>
      {/* Header */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at top, rgba(212, 175, 55, 0.15) 0%, transparent 60%)",
          }}
        />
        <div className="relative z-10 max-w-6xl mx-auto px-4 pt-12 pb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-black text-[#D4AF37] mb-3">
              🎬 استوديو الفيديو بالذكاء الاصطناعي
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              اصنع فيديوهات مذهلة بقوة الذكاء الاصطناعي - اكتب وصفك وشاهد السحر يتحقق
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-6xl mx-auto px-4 mb-8">
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setActiveTab("create")}
            className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
              activeTab === "create"
                ? "bg-[#D4AF37] text-black shadow-[0_0_25px_rgba(212,175,55,0.4)]"
                : "bg-white/5 text-gray-400 hover:bg-white/10"
            }`}
          >
            ✨ إنشاء فيديو
          </button>
          <button
            onClick={() => setActiveTab("gallery")}
            className={`px-8 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
              activeTab === "gallery"
                ? "bg-[#D4AF37] text-black shadow-[0_0_25px_rgba(212,175,55,0.4)]"
                : "bg-white/5 text-gray-400 hover:bg-white/10"
            }`}
          >
            🎞️ معرض الفيديوهات {videos.length > 0 && `(${videos.length})`}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 pb-20">
        <AnimatePresence mode="wait">
          {activeTab === "create" ? (
            <motion.div
              key="create"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Prompt Input */}
              <div className="bg-white/5 border border-[#D4AF37]/20 rounded-2xl p-6 mb-6">
                <label className="block text-[#D4AF37] font-bold text-xl mb-3">
                  📝 وصف الفيديو
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="اكتب وصفاً تفصيلياً للفيديو الذي تريد إنشاءه..."
                  className="w-full bg-black/50 border border-[#D4AF37]/30 rounded-xl p-4 text-white placeholder-gray-600 focus:outline-none focus:border-[#D4AF37] focus:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all duration-300 resize-none text-lg"
                  rows={4}
                  dir="rtl"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="text-gray-500 text-sm ml-2">اقتراحات:</span>
                  {PROMPT_SUGGESTIONS.map((suggestion, i) => (
                    <button
                      key={i}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="text-xs bg-[#D4AF37]/10 text-[#D4AF37] px-3 py-1.5 rounded-full hover:bg-[#D4AF37]/20 transition-colors border border-[#D4AF37]/20"
                    >
                      {suggestion.slice(0, 40)}...
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Selection */}
              <div className="bg-white/5 border border-[#D4AF37]/20 rounded-2xl p-6 mb-6">
                <label className="block text-[#D4AF37] font-bold text-xl mb-4">
                  🎨 أسلوب الفيديو
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {VIDEO_STYLES.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setSelectedStyle(style.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-300 text-right ${
                        selectedStyle === style.id
                          ? "border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                          : "border-white/10 bg-white/5 hover:border-white/20"
                      }`}
                    >
                      <div className="text-3xl mb-2">{style.icon}</div>
                      <div className="font-bold text-white">{style.label}</div>
                      <div className="text-xs text-gray-400 mt-1">{style.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration Selection */}
              <div className="bg-white/5 border border-[#D4AF37]/20 rounded-2xl p-6 mb-6">
                <label className="block text-[#D4AF37] font-bold text-xl mb-4">
                  ⏱️ مدة الفيديو
                </label>
                <div className="flex gap-4">
                  {DURATION_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => setSelectedDuration(opt.value)}
                      className={`flex-1 py-3 rounded-xl font-bold text-lg border-2 transition-all duration-300 ${
                        selectedDuration === opt.value
                          ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37]"
                          : "border-white/10 bg-white/5 text-gray-400 hover:border-white/20"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <motion.button
                onClick={handleGenerate}
                disabled={!prompt.trim() || isGenerating}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-5 rounded-2xl font-black text-2xl transition-all duration-300 ${
                  !prompt.trim() || isGenerating
                    ? "bg-gray-800 text-gray-600 cursor-not-allowed"
                    : "bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-black shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)]"
                }`}
              >
                {isGenerating ? (
                  <span className="flex items-center justify-center gap-3">
                    <svg className="animate-spin h-7 w-7" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                    جاري إنشاء الفيديو بالذكاء الاصطناعي...
                  </span>
                ) : (
                  "🚀 إنشاء الفيديو الآن"
                )}
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {videos.length === 0 ? (
                <div className="text-center py-20">
                  <div className="text-6xl mb-4">🎬</div>
                  <p className="text-gray-500 text-xl">لم تنشئ أي فيديو بعد</p>
                  <button
                    onClick={() => setActiveTab("create")}
                    className="mt-4 text-[#D4AF37] underline hover:no-underline"
                  >
                    ابدأ بإنشاء أول فيديو
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {videos.map((video) => (
                    <motion.div
                      key={video.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="bg-white/5 border border-[#D4AF37]/20 rounded-2xl overflow-hidden"
                    >
                      {/* Thumbnail */}
                      <div
                        className="aspect-video relative flex items-center justify-center"
                        style={{
                          background: video.status === "ready" ? video.thumbnailUrl : "#111",
                        }}
                      >
                        {video.status === "generating" ? (
                          <div className="text-center">
                            <svg className="animate-spin h-12 w-12 text-[#D4AF37] mx-auto mb-2" viewBox="0 0 24 24">
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="none"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                            <p className="text-[#D4AF37] text-sm">جاري الإنشاء...</p>
                          </div>
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-16 h-16 bg-black/50 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20 cursor-pointer hover:bg-black/70 transition-colors">
                              <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>
                        )}

                        {/* Duration badge */}
                        {video.status === "ready" && (
                          <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                            {video.duration}s
                          </div>
                        )}
                      </div>

                      {/* Info */}
                      <div className="p-4">
                        <p className="text-white text-sm line-clamp-2 mb-2" dir="rtl">
                          {video.prompt}
                        </p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>
                            {VIDEO_STYLES.find((s) => s.id === video.style)?.icon}{" "}
                            {VIDEO_STYLES.find((s) => s.id === video.style)?.label}
                          </span>
                          <span>
                            {video.createdAt.toLocaleTimeString("ar-EG", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        {video.status === "ready" && (
                          <div className="mt-3 flex gap-2">
                            <button className="flex-1 py-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-lg text-sm font-bold hover:bg-[#D4AF37]/20 transition-colors">
                              تحميل
                            </button>
                            <button className="flex-1 py-2 bg-white/5 text-gray-400 rounded-lg text-sm font-bold hover:bg-white/10 transition-colors">
                              مشاركة
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Info Banner */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <div className="bg-gradient-to-r from-[#D4AF37]/5 to-transparent border border-[#D4AF37]/10 rounded-2xl p-6">
          <h3 className="text-[#D4AF37] font-bold text-lg mb-3">💡 كيف يعمل مولد الفيديو بالذكاء الاصطناعي؟</h3>
          <div className="grid md:grid-cols-3 gap-4 text-gray-400 text-sm">
            <div className="flex gap-3">
              <span className="text-2xl">1️⃣</span>
              <div>
                <strong className="text-white block">اكتب وصفك</strong>
                صف المشهد الذي تتخيله بالتفصيل
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">2️⃣</span>
              <div>
                <strong className="text-white block">اختر الأسلوب</strong>
                حدد نمط الفيديو والمدة المطلوبة
              </div>
            </div>
            <div className="flex gap-3">
              <span className="text-2xl">3️⃣</span>
              <div>
                <strong className="text-white block">شاهد النتيجة</strong>
                الذكاء الاصطناعي يحول كلماتك إلى فيديو
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
