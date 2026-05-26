import { useState, useEffect } from "react";
import { 
  ArrowLeft, ArrowRight, HelpCircle, LogOut, CheckCircle, 
  AlertTriangle, Play, X, ShieldAlert, Monitor, Video 
} from "lucide-react";
import { Exam, Question } from "../types";

interface StudentExamProps {
  exam: Exam;
  studentName: string;
  studentId: string;
  onFinishExam: (answers: { [qId: number]: number }, flagged: { [qId: number]: boolean }, warnings: number, isTerminated: boolean) => void;
  onLogout: () => void;
}

export default function StudentExam({ 
  exam, 
  studentName, 
  studentId, 
  onFinishExam,
  onLogout 
}: StudentExamProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<{ [qId: number]: number }>({});
  const [flagged, setFlagged] = useState<{ [qId: number]: boolean }>({});
  
  // Security Locks & Integrity states
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFsOverlay, setShowFsOverlay] = useState(true);
  const [warningsCount, setWarningsCount] = useState(0);
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [warningReason, setWarningReason] = useState("");
  const [isTerminated, setIsTerminated] = useState(false);
  
  // Toast notifications for illegal key presses
  const [toasts, setToasts] = useState<string[]>([]);
  
  // Custom Timer
  const [timeRemaining, setTimeRemaining] = useState(45 * 60); // 45 minutes

  const questions = exam.questions;
  const currentQuestion = questions[currentIdx];

  // Helper code to show short toasts
  const addToast = (msg: string) => {
    setToasts(prev => [...prev, msg]);
    setTimeout(() => {
      setToasts(prev => prev.slice(1));
    }, 3000);
  };

  // Fullscreen implementation
  const enterFullscreen = () => {
    const docElm = document.documentElement;
    if (docElm.requestFullscreen) {
      docElm.requestFullscreen()
        .then(() => {
          setIsFullscreen(true);
          setShowFsOverlay(false);
        })
        .catch((err) => {
          addToast(`Gagal mengaktifkan mode layar penuh: ${err.message}`);
        });
    } else {
      // Mock full screen state for testing environment if API is restricted in standard container
      setIsFullscreen(true);
      setShowFsOverlay(false);
    }
  };

  // Visibility, blur, and window resize listeners for integrity checks
  useEffect(() => {
    const handleFullscreenChange = () => {
      const isFsNow = !!document.fullscreenElement;
      setIsFullscreen(isFsNow);
      if (!isFsNow) {
        setShowFsOverlay(true);
        if (warningsCount < 3) {
          triggerViolation("Keluar dari Mode Layar Penuh");
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden && !isTerminated) {
        triggerViolation("Perpindahan Tab / Membuka Aplikasi Lain");
      }
    };

    const triggerViolation = (reason: string) => {
      setWarningsCount(prev => {
        const next = prev + 1;
        if (next >= 3) {
          setIsTerminated(true);
          // Auto submit standard results as terminated
          setTimeout(() => {
            onFinishExam(answers, flagged, next, true);
          }, 3500);
        } else {
          setWarningReason(reason);
          setShowWarningModal(true);
        }
        return next;
      });
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [warningsCount, isTerminated, answers, flagged]);

  // Block context menus and specific secure keyboard inputs
  useEffect(() => {
    const preventContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      addToast("Klik kanan dinonaktifkan dalam mode ujian.");
    };

    const preventKeys = (e: KeyboardEvent) => {
      if (e.key === "F12") {
        e.preventDefault();
        addToast("Akses Developer Tools dinonaktifkan.");
      }
      
      if (e.ctrlKey) {
        const restricted = ["c", "v", "p", "a", "u", "s"];
        if (restricted.includes(e.key.toLowerCase())) {
          e.preventDefault();
          addToast(`Kombinasi tombol Ctrl+${e.key.toUpperCase()} dinonaktifkan.`);
        }
      }
    };

    document.addEventListener("contextmenu", preventContextMenu);
    document.addEventListener("keydown", preventKeys);

    return () => {
      document.removeEventListener("contextmenu", preventContextMenu);
      document.removeEventListener("keydown", preventKeys);
    };
  }, []);

  // Timer Countdown loop
  useEffect(() => {
    if (showFsOverlay || isTerminated) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          onFinishExam(answers, flagged, warningsCount, false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [showFsOverlay, isTerminated, answers, flagged, warningsCount]);

  const handleSelectOption = (optIdx: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: optIdx
    }));
  };

  const handleToggleFlag = () => {
    setFlagged(prev => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id]
    }));
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx(prev => prev - 0 - 1);
    }
  };

  const formatTimerValue = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleEndExamClick = () => {
    const confirmSubmit = window.confirm("Apakah Anda yakin ingin mengakhiri ujian sekarang? Jawaban Anda akan dihitung langsung.");
    if (confirmSubmit) {
      onFinishExam(answers, flagged, warningsCount, false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between real-time-app bg-background select-none text-on-surface select-none">
      
      {/* 1. FULLSCREEN EXAM OVERLAY */}
      {showFsOverlay && !isTerminated && (
        <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center">
          <div className="glass-panel p-8 max-w-md w-full rounded-2xl border border-white/10 shadow-2xl flex flex-col items-center gap-6">
            <div className="w-16 h-16 rounded-full bg-primary-container/10 flex items-center justify-center">
              <ShieldAlert className="w-8 h-8 text-primary-container" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-on-surface">Mode Layar Penuh Diperlukan</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Ujian ini memerlukan mode layar penuh untuk memastikan keselarasan dan integritas akademik. Harap aktifkan untuk melanjutkan.
              </p>
            </div>

            <button
              onClick={enterFullscreen}
              className="w-full py-4 rounded-xl bg-primary-container hover:brightness-110 text-on-primary-container font-bold text-sm tracking-wide uppercase transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Mulai di Layar Penuh</span>
            </button>
          </div>
        </div>
      )}

      {/* 2. VIOLATION WARNING MODAL */}
      {showWarningModal && !isTerminated && (
        <div className="fixed inset-0 z-[90] bg-error-container/20 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel-heavy border-error/50 p-8 rounded-2xl max-w-md text-center shadow-[0_0_40px_rgba(255,180,171,0.15)] space-y-6">
            <div className="w-16 h-16 rounded-full bg-error-container/30 border border-error/40 flex items-center justify-center mx-auto animate-bounce">
              <AlertTriangle className="w-8 h-8 text-error" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-on-surface">Peringatan Pelanggaran!</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Aktivitas mencurigakan terdeteksi: <strong className="text-error">{warningReason}</strong>.
              </p>
            </div>

            <div className="inline-block bg-error/20 text-error px-5 py-2 rounded-full font-bold text-xs uppercase tracking-wider border border-error/30">
              Peringatan: {warningsCount} / 3
            </div>

            <button
              onClick={() => setShowWarningModal(false)}
              className="w-full py-3 rounded-xl border border-error text-error bg-error/10 hover:bg-error/20 font-bold text-sm transition-all cursor-pointer"
            >
              Saya Mengerti & Siap Melanjutkan
            </button>
          </div>
        </div>
      )}

      {/* 3. TERMINATED MODAL */}
      {isTerminated && (
        <div className="fixed inset-0 z-[120] bg-background/95 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel border-error/50 p-8 rounded-2xl max-w-md text-center shadow-[0_0_60px_rgba(255,180,171,0.3)] bg-surface-container-high/90 space-y-6">
            <div className="w-20 h-20 rounded-full bg-error/15 flex items-center justify-center mx-auto border-2 border-error text-error animate-pulse">
              <ShieldAlert className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-extrabold text-error tracking-tight">Akun Dihentikan</h2>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Ujian Anda telah dihentikan secara otomatis oleh sistem keamanan AuraExam karena pelanggaran berulang melampaui batas toleransi.
              </p>
            </div>

            <p className="text-xs font-mono text-on-surface-variant">Menghitung dan memproses nilai aman saat ini...</p>
          </div>
        </div>
      )}

      {/* 4. TOAST NOTIFICATION CONTAINER */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[110] flex flex-col gap-2">
        {toasts.map((toastMsg, tIdx) => (
          <div 
            key={tIdx} 
            className="bg-surface-container-highest border border-white/10 text-on-surface px-5 py-2.5 rounded-xl shadow-2xl font-semibold text-xs tracking-wide flex items-center gap-2 animate-fade-in-up uppercase"
          >
            <ShieldAlert className="w-4 h-4 text-error" />
            <span>{toastMsg}</span>
          </div>
        ))}
      </div>

      {/* 5. TOP NAV BAR */}
      <nav className="bg-surface/50 backdrop-blur-xl border-b border-white/10 shadow-[0_0_15px_rgba(0,240,255,0.15)] w-full flex justify-between items-center px-8 h-16 shrink-0 z-40">
        <div className="flex items-center gap-4">
          <span className="text-xl font-black tracking-tight text-primary-container">AuraExam</span>
          <div className="h-6 w-px bg-white/15"></div>
          <div className="text-left">
            <h1 className="text-xs md:text-sm font-bold text-on-surface truncate max-w-[280px]">
              {exam.title}
            </h1>
            <p className="font-mono text-[10px] text-on-surface-variant">
              Siswa: {studentName} (ID: {studentId})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          {/* Active indicator */}
          <div className="flex items-center gap-2">
            <span className="w-20 font-bold text-[10px] uppercase tracking-widest text-on-surface-variant text-right flex items-center gap-1.5 justify-end">
              <span className="w-2 h-2 rounded-full bg-error animate-pulse-fast animate-pulse"></span>
              Merekam
            </span>
          </div>

          {/* High-visibility Timer box */}
          <div className="flex items-center gap-2 bg-surface-container px-4 py-2 border border-white/5 rounded-xl font-mono">
            <Monitor className={`w-4 h-4 ${timeRemaining <= 300 ? "text-error animate-pulse" : "text-secondary"}`} />
            <span className={`text-base font-bold tracking-wider ${
              timeRemaining <= 300 ? "text-error animate-pulse font-extrabold" : "text-secondary"
            }`}>
              {formatTimerValue(timeRemaining)}
            </span>
          </div>

          <button 
            onClick={onLogout}
            className="px-3.5 py-2 rounded-lg border border-white/15 hover:bg-error/15 hover:text-error hover:border-error/20 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar</span>
          </button>
        </div>
      </nav>

      {/* 6. MAIN CENTRAL AREA */}
      <div className="flex-1 flex overflow-hidden w-full">
        
        {/* Left main: Questions area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar flex justify-center">
          <div className="w-full max-w-[800px] flex flex-col justify-between py-2">
            
            <div className="space-y-6">
              {/* Question Header */}
              <div className="flex justify-between items-center bg-surface-container-low p-4 rounded-xl border border-white/5 shadow-md">
                <h2 className="text-base md:text-lg font-bold text-on-surface">
                  Soal {currentQuestion.id} <span className="text-on-surface-variant font-normal text-sm">/ {questions.length}</span>
                </h2>
                <span className="bg-surface-container px-3 py-1 rounded-full font-mono text-primary-container text-xs font-bold border border-primary-container/20">
                  Poin: {currentQuestion.points}
                </span>
              </div>

              {/* Question Glass Card container */}
              <div className="glass-panel rounded-2xl p-6 md:p-8 border border-white/10 shadow-xl text-left">
                <p className="text-base md:text-lg text-on-surface font-semibold mb-8 leading-relaxed whitespace-pre-line">
                  {currentQuestion.text}
                </p>

                {/* Answer Options */}
                <div className="flex flex-col gap-4">
                  {currentQuestion.options.map((opt, optIdx) => {
                    const isSelected = answers[currentQuestion.id] === optIdx;
                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleSelectOption(optIdx)}
                        className={`text-left p-4 rounded-xl flex items-start gap-3 transition-all cursor-pointer border ${
                          isSelected 
                            ? "bg-primary-container/10 border-primary-container text-primary-container shadow-[0_0_15px_rgba(0,240,255,0.15)]" 
                            : "glass-panel bg-white/2 hover:bg-primary-container/5 border-white/10 hover:border-primary-container/30 text-on-surface"
                        }`}
                      >
                        <span className={`w-5 h-5 rounded-full border-2 shrink-0 flex items-center justify-center mt-0.5 ${
                          isSelected ? "border-primary-container" : "border-outline"
                        }`}>
                          {isSelected && <span className="w-2.5 h-2.5 bg-primary-container rounded-full" />}
                        </span>
                        <span className="text-sm md:text-base font-medium">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Navigation Actions under Card */}
            <div className="flex justify-between items-center mt-8">
              <button
                disabled={currentIdx === 0}
                onClick={handlePrev}
                className="px-5 py-3 rounded-xl border border-white/10 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all hover:bg-white/5 text-on-surface-variant hover:text-on-surface disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Sebelumnya</span>
              </button>

              <button
                onClick={handleToggleFlag}
                className={`px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all border cursor-pointer ${
                  flagged[currentQuestion.id]
                    ? "bg-secondary-container/30 text-secondary border-secondary"
                    : "bg-secondary-container/10 text-secondary border-secondary/30 hover:bg-secondary-container/20"
                }`}
              >
                <HelpCircle className="w-4 h-4 text-secondary" />
                <span>Ragu-ragu</span>
              </button>

              <button
                onClick={currentIdx === questions.length - 1 ? handleEndExamClick : handleNext}
                className="px-6 py-3 rounded-xl bg-primary-container hover:brightness-110 text-on-primary-container font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-lg hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] cursor-pointer"
              >
                <span>{currentIdx === questions.length - 1 ? "Selesai & Submit" : "Selanjutnya"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </main>

        {/* Right main: Navigation state Map sidebar */}
        <aside className="w-[320px] bg-surface-container-low/85 backdrop-blur-md border-l border-white/5 flex flex-col shrink-0">
          <div className="p-5 border-b border-white/5 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-on-surface">Navigasi Soal</h3>
            
            {/* Legend visual description */}
            <div className="grid grid-cols-2 gap-2 text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-tertiary-container shadow-inner"></span>
                <span>Terjawab</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded border border-outline"></span>
                <span>Belum</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-secondary-container/40 border border-secondary"></span>
                <span>Ragu-ragu</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded border-2 border-primary-container"></span>
                <span>Saat ini</span>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 custom-scrollbar">
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, qIdx) => {
                const isCurrent = qIdx === currentIdx;
                const isAnswered = answers[q.id] !== undefined;
                const isFlagged = flagged[q.id];

                let cellClass = "border border-outline text-on-surface-variant hover:bg-white/5";
                if (isCurrent) {
                  cellClass = "border-2 border-primary-container text-primary-container font-extrabold shadow-[0_0_12px_rgba(0,240,255,0.35)]";
                } else if (isFlagged) {
                  cellClass = "bg-secondary-container/40 border-2 border-secondary text-secondary font-bold";
                } else if (isAnswered) {
                  cellClass = "bg-tertiary-container text-on-tertiary-container font-bold hover:opacity-85";
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIdx(qIdx)}
                    className={`aspect-square flex items-center justify-center rounded-xl font-mono text-xs transition-all cursor-pointer ${cellClass}`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Footer Submit layout */}
          <div className="p-5 border-t border-white/5 bg-surface-container/60">
            <button
              onClick={handleEndExamClick}
              className="w-full py-4 rounded-xl bg-primary-container/20 border-2 border-primary-container/40 hover:bg-primary-container text-primary-container hover:text-on-primary-container font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
            >
              Akhiri Sesi Ujian
            </button>
          </div>
        </aside>

      </div>

    </div>
  );
}
