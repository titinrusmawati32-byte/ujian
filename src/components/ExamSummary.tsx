import { useState } from "react";
import { 
  Award, RefreshCw, CheckCircle, AlertTriangle, X, 
  HelpCircle, ChevronDown, ChevronUp, BookOpen, ShieldCheck 
} from "lucide-react";
import { Exam } from "../types";

interface ExamSummaryProps {
  exam: Exam;
  answers: { [qId: number]: number };
  flagged: { [qId: number]: boolean };
  warningsCount: number;
  isTerminated: boolean;
  onRestart: () => void;
}

export default function ExamSummary({
  exam,
  answers,
  flagged,
  warningsCount,
  isTerminated,
  onRestart
}: ExamSummaryProps) {
  const [showQuestionsReview, setShowQuestionsReview] = useState(false);
  const questions = exam.questions;
  
  // Calculate analytics
  let correctCount = 0;
  let totalScore = 0;
  let totalAchievable = questions.length * 5;

  questions.forEach((q) => {
    const isCorrect = answers[q.id] === q.correctAnswer;
    if (isCorrect) {
      correctCount++;
      totalScore += q.points;
    }
  });

  const percentage = Math.round((totalScore / totalAchievable) * 100);
  const didPass = percentage >= 70 && !isTerminated;

  // Grade descriptive analysis
  let gradeBadgeColor = "text-tertiary-container bg-tertiary-container/15 border border-tertiary-container/30";
  let gradeTitle = "Lulus dengan Pujian (Distinction)";
  let gradeFeedback = "Luar biasa! Penguasaan Anda terhadap konsep Cloud Architecture sangat mumpuni. Anda siap untuk sertifikasi real dunia!";

  if (isTerminated) {
    gradeBadgeColor = "text-error bg-error/15 border border-error/30";
    gradeTitle = "Sesi Diskualifikasi / Gagal";
    gradeFeedback = "Ujian dihentikan otomatis oleh sistem pengawas AuraExam karena terdeteksi pelanggaran interaksi berturut-turut melebihi batas toleransi.";
    totalScore = 0;
  } else if (percentage < 50) {
    gradeBadgeColor = "text-error bg-error/15 border border-error/30";
    gradeTitle = "Belum Kompeten";
    gradeFeedback = "Anda membutuhkan latihan lebih lanjut pada topik orkestrasi kontainer, arsitektur database terdistribusi, dan strategi replikasi data hibrid.";
  } else if (percentage < 70) {
    gradeBadgeColor = "text-secondary bg-secondary/15 border border-secondary/30";
    gradeTitle = "Lolos Ambang Batas (Marginal Pass)";
    gradeFeedback = "Anda lulus namun disarankan memperkuat pengetahuan pada manajemen load balancing dan optimalisasi biaya AWS Spot instances.";
  } else if (percentage < 90) {
    gradeBadgeColor = "text-primary-container bg-primary-container/15 border border-primary-container/30";
    gradeTitle = "Lolos Kompeten (Satisfactory Pass)";
    gradeFeedback = "Selamat! Anda menunjukkan pemahaman mumpuni pada hampir seluruh pilar AWS Well-Architected Framework.";
  }

  return (
    <div className="min-h-screen py-16 px-4 bg-background flex flex-col items-center justify-center relative overflow-hidden select-none">
      
      {/* Decorative Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] left-[10%] w-[45%] h-[45%] rounded-full bg-purple-600/20 blur-[120px] animate-blob"></div>
        <div className="absolute bottom-[10%] right-[10%] w-[45%] h-[45%] rounded-full bg-blue-600/20 blur-[120px] animate-blob" style={{ animationDelay: "3s" }}></div>
        <div className="absolute top-[40%] right-[30%] w-[25%] h-[25%] rounded-full bg-pink-600/10 blur-[100px] animate-blob" style={{ animationDelay: "6s" }}></div>
      </div>

      <div className="w-full max-w-2xl z-10 space-y-6 animate-fade-in-up">
        
        {/* Certificate/Result Header Box */}
        <div className="glass-panel rounded-3xl p-8 border border-white/10 shadow-2xl text-center space-y-6">
          <div className="flex justify-center">
            {isTerminated ? (
              <div className="w-20 h-20 rounded-full bg-error/10 border-2 border-error/30 flex items-center justify-center animate-pulse">
                <AlertTriangle className="w-10 h-10 text-error" />
              </div>
            ) : didPass ? (
              <div className="w-20 h-20 rounded-full bg-tertiary-container/10 border-2 border-tertiary-container/30 flex items-center justify-center shadow-[0_0_20px_rgba(0,247,166,0.2)]">
                <Award className="w-10 h-10 text-tertiary-container animate-bounce" />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full bg-secondary/10 border-2 border-secondary/30 flex items-center justify-center">
                <RefreshCw className="w-10 h-10 text-secondary" />
              </div>
            )}
          </div>

          <div className="space-y-2">
            <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${gradeBadgeColor}`}>
              {gradeTitle}
            </span>
            <h2 className="text-3xl font-extrabold text-on-surface tracking-tight">
              {isTerminated ? "Ujian Dibatalkan" : "Hasil Evaluasi Anda"}
            </h2>
            <p className="text-sm text-on-surface-variant font-medium max-w-md mx-auto leading-relaxed">
              {gradeFeedback}
            </p>
          </div>

          {/* Large dynamic Circular score progress indicator */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 py-6 border-y border-white/5">
            <div className="relative flex items-center justify-center">
              {/* SVG Ring progress */}
              <svg className="w-28 h-28 transform -rotate-90">
                <circle 
                  cx="56" cy="56" r="48" 
                  stroke="rgba(255,255,255,0.05)" 
                  strokeWidth="8" fill="transparent" 
                />
                <circle 
                  cx="56" cy="56" r="48" 
                  stroke={isTerminated ? "#ffb4ab" : didPass ? "#00f7a6" : "#ebb2ff"} 
                  strokeWidth="8" fill="transparent" 
                  strokeDasharray="301.6"
                  strokeDashoffset={isTerminated ? 301.6 : 301.6 - (301.6 * percentage) / 100}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute text-center">
                <p className="text-3xl font-black font-mono">
                  {isTerminated ? "0" : percentage}
                  <span className="text-xs text-on-surface-variant">%</span>
                </p>
                <p className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">Akurasi</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-left font-sans">
              <div className="p-3 bg-surface-container/50 rounded-xl border border-white/5">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Total Skor</p>
                <p className="text-xl font-black text-primary-container">
                  {isTerminated ? "0" : totalScore} <span className="text-xs text-on-surface-variant font-normal">/ {totalAchievable}</span>
                </p>
              </div>
              <div className="p-3 bg-surface-container/50 rounded-xl border border-white/5">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Benar / Salah</p>
                <p className="text-xl font-black text-secondary">
                  {isTerminated ? "0" : correctCount} <span className="text-xs text-on-surface-variant font-normal">/ {questions.length - correctCount}</span>
                </p>
              </div>
              <div className="p-3 bg-surface-container/50 rounded-xl border border-white/5">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Akurasi Deteksi</p>
                <p className="text-xl font-black text-tertiary-container flex items-center gap-1">
                  <ShieldCheck className="w-5 h-5 text-tertiary-container" />
                  <span>{warningsCount === 0 ? "100%" : `${Math.max(10, 100 - (warningsCount * 30))}%`}</span>
                </p>
              </div>
              <div className="p-3 bg-surface-container/50 rounded-xl border border-white/5">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Sanksi Peringatan</p>
                <p className={`text-xl font-black ${warningsCount >= 3 ? "text-error" : "text-on-surface"}`}>
                  {warningsCount} <span className="text-xs text-on-surface-variant font-normal">/ 3 Kali</span>
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              onClick={() => setShowQuestionsReview(!showQuestionsReview)}
              className="flex-1 py-3.5 rounded-xl border border-white/10 hover:bg-white/5 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer text-on-surface"
            >
              <span>{showQuestionsReview ? "Tutup Review Soal" : "Tinjau Semua Jawaban"}</span>
              {showQuestionsReview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            <button
              onClick={onRestart}
              className="flex-1 py-3.5 rounded-xl bg-primary-container text-on-primary-container hover:brightness-110 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>

        {/* Dynamic Detail review lists */}
        {showQuestionsReview && (
          <div className="space-y-4 max-h-[360px] overflow-y-auto pr-2 animate-fade-in-up">
            {questions.map((q) => {
              const studentAnswer = answers[q.id];
              const isCorrect = studentAnswer === q.correctAnswer;
              
              return (
                <div key={q.id} className="glass-panel rounded-2xl p-5 border border-white/5 hover:border-white/10 text-left space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold px-3 py-1 bg-surface-bright rounded-full">
                      SOAL {q.id}
                    </span>
                    <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1 ${
                      isCorrect ? "text-tertiary-container" : "text-error"
                    }`}>
                      {isCorrect ? (
                        <>
                          <CheckCircle className="w-4 h-4" />
                          <span>Benar</span>
                        </>
                      ) : (
                        <>
                          <X className="w-4 h-4" />
                          <span>Salah ({studentAnswer !== undefined ? "Opsi Salah" : "Belum Dijawab"})</span>
                        </>
                      )}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-on-surface tracking-wide">{q.text}</p>
                  
                  <div className="space-y-1.5 text-xs font-medium">
                    <p className="text-on-surface-variant flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-tertiary-container"></span>
                      <span>Kunci Jawaban: {q.options[q.correctAnswer]}</span>
                    </p>
                    {studentAnswer !== undefined && !isCorrect && (
                      <p className="text-error/80 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-error"></span>
                        <span>Jawaban Anda: {q.options[studentAnswer]}</span>
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
}
