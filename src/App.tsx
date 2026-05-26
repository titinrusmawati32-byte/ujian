import { useState, useEffect, useRef } from "react";
import PortalSelection from "./components/PortalSelection";
import AdminDashboard from "./components/AdminDashboard";
import StudentExam from "./components/StudentExam";
import ExamSummary from "./components/ExamSummary";
import { mockExam, initialStudentSessions } from "./data/mockData";
import { Exam, Question, UserAccount, StudentSession } from "./types";
import { ShieldCheck, BookOpen, Clock, AlertCircle } from "lucide-react";

export default function App() {
  const [userRole, setUserRole] = useState<"admin" | "student" | null>(null);
  const [userId, setUserId] = useState("");
  const [userName, setUserName] = useState("");
  
  // Exams state list so we can update dynamically
  const [exams, setExams] = useState<Exam[]>([mockExam]);
  const [studentSessions, setStudentSessions] = useState<StudentSession[]>(initialStudentSessions);

  // User database configured through admin settings
  const [userAccounts, setUserAccounts] = useState<UserAccount[]>([
    { username: "10199", password: "password", role: "admin", name: "Admin Controller" },
    { username: "10492", password: "password", role: "student", name: "Budi Santoso" },
    { username: "10493", password: "password", role: "student", name: "Siti Aminah" },
    { username: "10494", password: "password", role: "student", name: "Agus Pratama" },
    { username: "10495", password: "password", role: "student", name: "Dewi Kusuma" },
    { username: "10496", password: "password", role: "student", name: "Irvan Hakim" },
    { username: "10497", password: "password", role: "student", name: "Fanya Aliska" }
  ]);

  // Track if backend data has loaded to prevent initial state overwrite
  const isLoadedRef = useRef(false);

  // Fetch full state on mount
  useEffect(() => {
    fetch("/api/database")
      .then(res => {
        if (!res.ok) throw new Error("Network status error");
        return res.json();
      })
      .then(data => {
        if (data.exams && Array.isArray(data.exams) && data.exams.length > 0) {
          setExams(data.exams);
        }
        if (data.studentSessions && Array.isArray(data.studentSessions)) {
          setStudentSessions(data.studentSessions);
        }
        if (data.userAccounts && Array.isArray(data.userAccounts)) {
          setUserAccounts(data.userAccounts);
        }
        isLoadedRef.current = true;
      })
      .catch(err => {
        console.warn("Backend API is unavailable or offline, defaulting to static client state.", err);
        isLoadedRef.current = true;
      });
  }, []);

  // Synchronize exams to backend
  useEffect(() => {
    if (!isLoadedRef.current) return;
    fetch("/api/exams", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ exams })
    }).catch(err => console.error("Error synchronizing exams:", err));
  }, [exams]);

  // Synchronize student sessions
  useEffect(() => {
    if (!isLoadedRef.current) return;
    fetch("/api/student-sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentSessions })
    }).catch(err => console.error("Error synchronizing student sessions:", err));
  }, [studentSessions]);

  // Synchronize accounts
  useEffect(() => {
    if (!isLoadedRef.current) return;
    fetch("/api/accounts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userAccounts })
    }).catch(err => console.error("Error synchronizing accounts:", err));
  }, [userAccounts]);

  // Student exam stages
  const [examStage, setExamStage] = useState<"gate" | "exam" | "summary">("gate");
  
  // Student active attempt outcome
  const [attemptAnswers, setAttemptAnswers] = useState<{ [qId: number]: number }>({});
  const [attemptFlagged, setAttemptFlagged] = useState<{ [qId: number]: boolean }>({});
  const [warningsCount, setWarningsCount] = useState(0);
  const [isTerminated, setIsTerminated] = useState(false);

  const handleLogin = (role: "admin" | "student", id: string, name: string) => {
    setUserRole(role);
    setUserId(id);
    setUserName(name);
    setExamStage("gate");
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserId("");
    setUserName("");
    // Reset Student exam attempt values
    setAttemptAnswers({});
    setAttemptFlagged({});
    setWarningsCount(0);
    setIsTerminated(false);
  };

  const handleAddQuestionToBank = (newQuestion: Question) => {
    setExams(prev => prev.map(ex => {
      // Add questions to our active Cloud exam
      return {
        ...ex,
        questions: [...ex.questions, newQuestion],
        totalQuestions: ex.totalQuestions + 1
      };
    }));
  };

  const handleFinishExam = (
    finalAnswers: { [qId: number]: number },
    finalFlagged: { [qId: number]: boolean },
    warnings: number,
    terminated: boolean
  ) => {
    setAttemptAnswers(finalAnswers);
    setAttemptFlagged(finalFlagged);
    setWarningsCount(warnings);
    setIsTerminated(terminated);
    setExamStage("summary");
  };

  return (
    <div className="min-h-screen bg-background font-sans text-on-surface">
      {/* RENDER CURRENT PERSISTENT FLOW */}
      {userRole === null && (
        <PortalSelection 
          onLogin={handleLogin} 
          accounts={userAccounts}
        />
      )}

      {userRole === "admin" && (
        <AdminDashboard 
          exams={exams}
          studentSessions={studentSessions}
          onLogout={handleLogout}
          onAddQuestion={handleAddQuestionToBank}
          onUpdateExams={setExams}
          accounts={userAccounts}
          onUpdateAccounts={setUserAccounts}
          onUpdateStudentSessions={setStudentSessions}
        />
      )}

      {userRole === "student" && (
        <>
          {examStage === "gate" && (
            <div className="min-h-screen flex items-center justify-center relative px-4 select-none">
              {/* Decorative Background Mesh */}
              <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[10%] w-[45%] h-[45%] rounded-full bg-purple-600/20 blur-[120px] animate-blob"></div>
                <div className="absolute bottom-[10%] right-[10%] w-[45%] h-[45%] rounded-full bg-blue-600/20 blur-[120px] animate-blob" style={{ animationDelay: "3s" }}></div>
                <div className="absolute top-[40%] right-[30%] w-[25%] h-[25%] rounded-full bg-pink-600/10 blur-[100px] animate-blob" style={{ animationDelay: "6s" }}></div>
              </div>

              <div className="w-full max-w-xl z-10 glass-panel p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6 text-left animate-fade-in-up">
                
                <div className="flex items-center gap-3.5 mb-2 border-b border-white/5 pb-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary-container/10 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-primary-container" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-on-surface">Evaluasi Keamanan Terverifikasi</h2>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">AuraExam secure check</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-extrabold text-primary tracking-tight">
                    {exams[0].title}
                  </h3>
                  <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                    Ujian ini diselenggarakan secara terpusat dengan integritas tinggi. Akun kamera Anda akan merekam aktivitas secara real-time. Membuka tab browser lain, beralih fokus, atau menutup mode layar penuh akan dicatat sistem sebagai sanksi pelanggaran.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 py-2 font-mono text-xs">
                  <div className="p-3 bg-surface-container/60 rounded-xl border border-white/5 space-y-0.5">
                    <p className="text-on-surface-variant text-[9px] uppercase tracking-wider font-sans font-bold">Butir Soal</p>
                    <p className="text-sm font-extrabold text-on-surface flex items-center gap-1">
                      <BookOpen className="w-4 h-4 text-primary-container" />
                      <span>{exams[0].questions.length} Pertanyaan</span>
                    </p>
                  </div>
                  <div className="p-3 bg-surface-container/60 rounded-xl border border-white/5 space-y-0.5">
                    <p className="text-on-surface-variant text-[9px] uppercase tracking-wider font-sans font-bold">Durasi Waktu</p>
                    <p className="text-sm font-extrabold text-on-surface flex items-center gap-1">
                      <Clock className="w-4 h-4 text-secondary" />
                      <span>{exams[0].durationMinutes} Menit</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3.5 pt-4">
                  <button
                    onClick={() => setExamStage("exam")}
                    className="w-full py-4 rounded-xl bg-primary-container text-on-primary-container hover:brightness-110 font-bold text-xs uppercase tracking-widest hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all cursor-pointer text-center"
                  >
                    Konfirmasi & Mulai Ujian
                  </button>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full py-3 rounded-xl border border-white/10 hover:bg-white/5 text-on-surface-variant hover:text-on-surface font-bold text-xs uppercase tracking-widest transition-all cursor-pointer text-center"
                  >
                    Batal, Kembali Ke Menu Utama
                  </button>
                </div>

              </div>
            </div>
          )}

          {examStage === "exam" && (
            <StudentExam 
              exam={exams[0]}
              studentName={userName}
              studentId={userId}
              onFinishExam={handleFinishExam}
              onLogout={handleLogout}
            />
          )}

          {examStage === "summary" && (
            <ExamSummary 
              exam={exams[0]}
              answers={attemptAnswers}
              flagged={attemptFlagged}
              warningsCount={warningsCount}
              isTerminated={isTerminated}
              onRestart={handleLogout}
            />
          )}
        </>
      )}

    </div>
  );
}
