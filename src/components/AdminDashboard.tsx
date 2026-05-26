import React, { useState, useRef } from "react";
import { 
  Users, Activity, BarChart2, AlertTriangle, 
  Search, ShieldAlert, Monitor, Video, VideoOff, Eye, EyeOff, 
  Settings, LogOut, CheckCircle, Plus, BookOpen, Download, HelpCircle, X,
  FileSpreadsheet, Upload, Trash2, Key, ShieldCheck, UserCheck, RefreshCw, Edit2
} from "lucide-react";
import { Exam, StudentSession, Question, UserAccount } from "../types";

interface AdminDashboardProps {
  exams: Exam[];
  studentSessions: StudentSession[];
  onLogout: () => void;
  onAddQuestion: (q: Question) => void;
  onUpdateExams?: (exams: Exam[]) => void;
  accounts: UserAccount[];
  onUpdateAccounts: (accounts: UserAccount[]) => void;
  onUpdateStudentSessions: (sessions: StudentSession[]) => void;
}

const SUBJECTS = [
  "Pendidikan Agama dan Budi Pekerti",
  "Pendidikan Pancasila",
  "Bahasa Indonesia",
  "Matematika",
  "Ilmu Pengetahuan Alam dan Sosial (IPAS) (Diajarkan mulai kelas 4, 5, dan 6)",
  "Bahasa Inggris (Merupakan mata pelajaran pilihan)",
  "Seni dan Budaya (Meliputi: Seni Musik, Seni Rupa, Seni Teater, dan Seni Tari)",
  "Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)"
];

const SUBJECT_MOCK_QUESTIONS: { [key: string]: { text: string; options: string[]; correctAnswer: number }[] } = {
  "Pendidikan Agama dan Budi Pekerti": [
    {
      text: "Bagaimana cara mengekspresikan sikap toleransi yang benar saat berinteraksi dengan teman sekolah yang berbeda keyakinan sesuai nilai budi pekerti?",
      options: [
        "Menghindari berdiskusi dengan teman berbeda agama",
        "Saling menghormati tata laksana ibadah masing-masing tanpa mencela",
        "Memaksa mereka mengikuti tata laksana ibadah kita",
        "Mengabaikan keberadaan perbedaan ritual keagamaan"
      ],
      correctAnswer: 1
    },
    {
      text: "Budi pekerti luhur mengajarkan kita untuk selalu jujur. Tindakan mana yang mencerminkan kejujuran di lingkungan ujian sekolah?",
      options: [
        "Membantu teman yang kesulitan menjawab soal demi setia kawan",
        "Menulis lembar jawaban secara mandiri tanpa menyontek atau menengok",
        "Menyembunyikan buku catatan di bawah kolong meja kelas",
        "Menghafal seluruh lembar bocoran tanggapan dari alumni"
      ],
      correctAnswer: 1
    },
    {
      text: "Mengapa nilai kemanusiaan yang adil dan beradab sangat dijaga dalam ajaran agama?",
      options: [
        "Agar semua manusia tunduk di bawah pimpinan tunggal",
        "Untuk menciptakan keharmonisan sosial yang setara tanpa kasta",
        "Mempercepat pembangunan infrastruktur industri kota besar",
        "Menaikkan pendapatan nasional per kapita daerah tertinggal"
      ],
      correctAnswer: 1
    },
    {
      text: "Sopan santun kepada guru dan orang tua adalah bagian dari akhlakul karimah. Di bawah ini perilaku yang mencerminkan hal tersebut adalah...",
      options: [
        "Memotong pembicaraan orang tua saat sedang dinasihati secara keras",
        "Memberi salam yang santun dan berbicara dengan nada lembut penuh hormat",
        "Berpaling muka saat berpapasan dengan guru di koridor jalan umum",
        "Masuk ke dalam kelas tanpa mengetuk pintu atau mengucap salam"
      ],
      correctAnswer: 1
    },
    {
      text: "Saat melihat salah satu teman terjatuh di tengah lapangan olahraga, reaksi spontan yang didorong oleh budi pekerti luhur adalah...",
      options: [
        "Menertawakannya bersama teman lain sebagai lelucon",
        "Segera menolong dan membawanya ke ruang UKS jika terluka",
        "Melaporkan kepada guru piket harian agar dihukum disiplin",
        "Mengabaikannya karena menganggapnya bukan urusan kita"
      ],
      correctAnswer: 1
    }
  ],
  "Pendidikan Pancasila": [
    {
      text: "Pancasila memiliki kedudukan sebagai pandangan hidup bangsa Indonesia. Apa arti penting Pancasila dalam kedudukan tersebut?",
      options: [
        "Sebagai alat pemersatu yang mengarahkan bangsa dalam memecahkan masalah",
        "Sebagai sumber hukum tertulis tunggal bagi seluruh aparatur negara",
        "Sebagai pedoman mutlak untuk mengganti konstitusi secara berkala",
        "Sebagai simbol kebanggaan kebudayaan tanpa kekuatan hukum mengikat"
      ],
      correctAnswer: 0
    },
    {
      text: "Sila ketiga Pancasila berbunyi 'Persatuan Indonesia'. Konsep mana yang paling penting untuk mempertahankan persatuan di era digital?",
      options: [
        "Menyebarkan kabar sensitif agar warga bersiap diri dari bahaya",
        "Memfilter berita bohong (hoax) dan mengutamakan toleransi di media sosial",
        "Membatasi konektivitas internet secara berkala di tingkat nasional",
        "Membentuk forum tertutup eksklusif khusus untuk suku mayoritas"
      ],
      correctAnswer: 1
    },
    {
      text: "Sikap mana di bawah ini yang mencerminkan pengamalan Sila Keempat Pancasila dalam kehidupan bermasyarakat?",
      options: [
        "Memutuskan aturan rukun tetangga secara sepihak oleh ketua lingkungan",
        "Menyelesaikan konflik warga melalui musyawarah mufakat penuh kekeluargaan",
        "Melakukan unjuk rasa anarkis demi membela golongan sendiri secara mutlak",
        "Memaksakan kehendak peribadi dalam pemilihan pengurus karang taruna"
      ],
      correctAnswer: 1
    },
    {
      text: "Semboyan Bhinneka Tunggal Ika yang tercengkeram pada lambang Garuda Pancasila memiliki arti...",
      options: [
        "Berbeda-beda tetapi tetap satu jua",
        "Persatuan di atas segala perbedaan politik praktis",
        "Keseragaman budaya demi mempermudah persatuan nasional",
        "Keanekaragaman yang bebas tanpa adanya koordinasi tata negara"
      ],
      correctAnswer: 0
    },
    {
      text: "Lembaga tinggi negara mana yang memiliki wewenang melantik Presiden dan Wakil Presiden hasil pemilihan umum sesuai UUD 1945?",
      options: [
        "Mahkamah Agung (MA) Republik Indonesia",
        "Dewan Perwakilan Rakyat (DPR) Republik Indonesia",
        "Majelis Permusyawaratan Rakyat (MPR) Republik Indonesia",
        "Komisi Pemilihan Umum (KPU) Republik Indonesia"
      ],
      correctAnswer: 2
    }
  ],
  "Bahasa Indonesia": [
    {
      text: "Manakah kalimat berikut yang menggunakan ejaan bahasa Indonesia (EBI) dan tanda baca secara baku dan tepat?",
      options: [
        "Ibu membeli sayur, buah dan bumbu dapur dipasar tradisional.",
        "Bapak sosiologi Indonesia, Profesor Selo Soemardjan wafat tahun 2003.",
        "Semua peserta yang membawa tas, harus menitipkan barangnya di loker.",
        "Apabila hari hujan deras sekali, kemungkinan jalan protokoler akan macet."
      ],
      correctAnswer: 3
    },
    {
      text: "Sinonim dari kata 'signifikan' dalam kalimat 'Teknologi berimplikasi signifikan pada pendidikan' adalah...",
      options: [
        "Sementara / Tidak bertahan lama",
        "Sangat penting / Sangat berarti",
        "Sederhana / Mudah dipahami",
        "Menyeluruh / Menjangkau semua aspek"
      ],
      correctAnswer: 1
    },
    {
      text: "Tulisan artikel opini di surat kabar yang mengekspresikan pandangan resmi redaksi terhadap suatu isu hangat disebut...",
      options: [
        "Tajuk Rencana (Editorial)",
        "Esai Sastra Kontemporer",
        "Resensi Buku Ilmiah",
        "Berita Utama (Feature)"
      ],
      correctAnswer: 0
    },
    {
      text: "Gagasan pokok atau ide utama dari paragraf biasanya dapat ditemukan guru atau pembaca pada...",
      options: [
        "Kalimat penjelas spesifik di bagian tengah paragraf",
        "Kalimat utama yang terletak di awal deduktif atau akhir induktif",
        "Seluruh kalimat pendukung secara kolektif berurutan",
        "Glosarium istilah di kaki halaman publikasi buku"
      ],
      correctAnswer: 1
    },
    {
      text: "Manakah kosakata di bawah ini yang tergolong ke dalam bentuk kata tidak baku?",
      options: [
        "Aktivitas",
        "Apotek",
        "Praktek",
        "Analisis"
      ],
      correctAnswer: 2
    }
  ],
  "Matematika": [
    {
      text: "Sebuah toko pakaian memberikan diskon ganda berupa 20% + 10% untuk seluruh kaos olahraga. Jika harga dasar kaos tersebut adalah Rp 150.000, berapakah harga akhir kaos setelah diskon?",
      options: [
        "Rp 105.000",
        "Rp 108.000",
        "Rp 112.500",
        "Rp 115.000"
      ],
      correctAnswer: 1
    },
    {
      text: "Berapakah nilai variabel 'x' yang memenuhi persamaan linear satu variabel berikut ini: 3x - 7 = 5x + 9?",
      options: [
        "x = 8",
        "x = -8",
        "x = 1",
        "x = -1"
      ],
      correctAnswer: 1
    },
    {
      text: "Sebuah tangki silinder memiliki jari-jari alas 7 cm dan tinggi silinder 10 cm. Berapakah volume silinder tersebut bila nilai pi = 22/7?",
      options: [
        "770 cm kubik",
        "1.540 cm kubik",
        "3.080 cm kubik",
        "154 cm kubik"
      ],
      correctAnswer: 1
    },
    {
      text: "Jika sepasang dadu bermata enam dilempar bersama-sama sekali, berapakah peluang munculnya jumlah kedua mata dadu sama dengan 8?",
      options: [
        "5/36",
        "6/36",
        "4/36",
        "1/6"
      ],
      correctAnswer: 0
    },
    {
      text: "Rata-rata berat badan dari 9 siswa adalah 78 kg. Jika berat badan seorang murid baru digabungkan, rata-ratanya berubah menjadi 80 kg. Berapa berat murid baru tersebut?",
      options: [
        "88 kg",
        "92 kg",
        "96 kg",
        "98 kg"
      ],
      correctAnswer: 3
    }
  ],
  "Ilmu Pengetahuan Alam dan Sosial (IPAS) (Diajarkan mulai kelas 4, 5, dan 6)": [
    {
      text: "Proses pengolahan nutrisi organik oleh tanaman klorofil dengan bantuan elemen air, gas karbon dioksida dan pancaran surya dinamakan...",
      options: [
        "Respirasi Internal Tumbuhan",
        "Fotosintesis Karbohidrat",
        "Transpirasi Stomata Kutikula",
        "Mitosis Sel Vaskuler"
      ],
      correctAnswer: 1
    },
    {
      text: "Contoh transisi wujud benda dari padat langsung bergeser menjadi unsur gas tanpa mencair atau meleleh (proses menyublim) adalah...",
      options: [
        "Es batu murni yang didiamkan terbuka pada suhu tropis",
        "Kapus baras (kamper) di lemari yang menguap habis perlahan",
        "Air mineral mendidih mengeluarkan gelembung dan asap uap",
        "Logam baja cair panas membeku saat dicetak cetakan"
      ],
      correctAnswer: 1
    },
    {
      text: "Pelindung magnet bumi terkuat yang melindungi seluruh makhluk dunia dari badai radiasi angin matahari berenergi tinggi dinamakan...",
      options: [
        "Dinamo Magnetofon Khatulistiwa",
        "Medan Magnetik Bumi (Magnetosfer)",
        "Batuan Magnetit Alami Alpen",
        "Kutub Buatan Nikel-Kobalt Industri"
      ],
      correctAnswer: 1
    },
    {
      text: "Indonesia secara geografis disebut negara kelautan (maritim) yang luas. Parameter pokok terminologi maritim adalah...",
      options: [
        "Kepadatan tinggi areal hutan alami tropis nasional",
        "Kepemilikan luas lautan dan kepulauan berdaulat kaya biota air",
        "Profesi agraris persawahan padi tadah hujan warga desa",
        "Lokasi lintasan patahan lempeng bumi aktif cincin api"
      ],
      correctAnswer: 1
    },
    {
      text: "Kerajaan berlatar belakang Buddha tertua di Nusantara yang menjadi kiblat rujukan pengajaran bahasa Sanskerta kuno Asia Tenggara adalah...",
      options: [
        "Kerajaan Kutai Kuno",
        "Kerajaan Sriwijaya",
        "Kerajaan Majapahit Raya",
        "Kerajaan Tarumanegara"
      ],
      correctAnswer: 1
    }
  ],
  "Bahasa Inggris (Merupakan mata pelajaran pilihan)": [
    {
      text: "Choose the correct sentence that describes a routine action in the present simple tense accurately:",
      options: [
        "My brother is writing an English exam paper yesterday afternoon.",
        "Our English teacher usually drinks hot tea before starting the online class.",
        "They have gone to the national library in Jakarta last weekend.",
        "She will be visiting her grandparents in Surabaya next holiday."
      ],
      correctAnswer: 1
    },
    {
      text: "What is the most suitable synonym for the word 'innovative' in a high-tech learning environment?",
      options: [
        "Traditional",
        "Creative and Novel",
        "Obsolete",
        "Redundant"
      ],
      correctAnswer: 1
    },
    {
      text: "He ... to the teacher's explanation very carefully in the classroom right now.",
      options: [
        "listens",
        "is listening",
        "listened",
        "will listen"
      ],
      correctAnswer: 1
    },
    {
      text: "Complete the conditional sentence: 'If she ... harder, she would pass the final TOEFL certification with a perfect score.'",
      options: [
        "study",
        "studied",
        "has studied",
        "will study"
      ],
      correctAnswer: 1
    },
    {
      text: "What is the opposite meaning (antonym) of the word 'vivid'?",
      options: [
        "Bright and shining",
        "Dull and blurry",
        "Realistic and sharp",
        "Energetic and loud"
      ],
      correctAnswer: 1
    }
  ],
  "Seni dan Budaya (Meliputi: Seni Musik, Seni Rupa, Seni Teater, dan Seni Tari)": [
    {
      text: "Alat musik petik tradisional asal Nusa Tenggara Timur (NTT) yang tubuh utamanya terbuat dari wadah anyaman daun lontar adalah...",
      options: [
        "Angklung bambu jawa",
        "Sasando petik NTT",
        "Kolintang pukul kayu",
        "Gamelan perunggu gong"
      ],
      correctAnswer: 1
    },
    {
      text: "Tari tradisional Saman yang mengutamakan kecepatan ketukan tangan dan kekompakan gerakan penari berasal dari provinsi...",
      options: [
        "Sumatera Barat (Minang)",
        "Aceh (Darussalam)",
        "Sulawesi Selatan (Bugis)",
        "Kalimantan Timur (Dayak)"
      ],
      correctAnswer: 1
    },
    {
      text: "Teknik menggambar atau melukis dengan cara menggosokkan arang atau pensil secara rebah untuk menghasilkan bayangan gelap terang disebut teknik...",
      options: [
        "Pointilis bertitik",
        "Dussel gosok",
        "Siluet blok hitam",
        "Aquarel sapuan basah"
      ],
      correctAnswer: 1
    },
    {
      text: "Salah satu fungsi utama dari rumah adat daerah joglo di Jawa Tengah yang berukuran luas di bagian depan (pendopo) adalah...",
      options: [
        "Tempat penyimpanan logistik padi hasil panen raya",
        "Ruang terbuka untuk bermusyawarah, menyambut tamu, dan pertunjukan seni",
        "Ruang ritual tertutup untuk pemujaan leluhur keluarga",
        "Bunker perlindungan dari bencana alam letusan gunung berapi"
      ],
      correctAnswer: 1
    },
    {
      text: "Candi Borobudur di Magelang, Jawa Tengah, merupakan candi peninggalan kebudayaan dari dinasti/wangsa...",
      options: [
        "Sanjaya Hindu",
        "Syailendra Buddha",
        "Isyana Medang",
        "Girindrawardhana Majapahit"
      ],
      correctAnswer: 1
    }
  ],
  "Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)": [
    {
      text: "Berapakah jumlah pemain inti dalam satu tim sepak bola yang berada di lapangan hijau selama pertandingan berjalan resmi?",
      options: [
        "9 orang pemain",
        "11 orang pemain",
        "12 orang pemain",
        "7 orang pemain"
      ],
      correctAnswer: 1
    },
    {
      text: "Gerakan meregangkan otot-otot tubuh secara berangsur-angsur sebelum memulai aktivitas olahraga inti disebut gerakan...",
      options: [
        "Pendinginan (cooling down)",
        "Pemanasan (warming up)",
        "Inti aerobik dan kardio fisik",
        "Interval training detak jantung"
      ],
      correctAnswer: 1
    },
    {
      text: "Zat makanan makronutrien yang berfungsi sebagai sumber energi utama dan tercepat bagi tubuh manusia saat berolahraga adalah...",
      options: [
        "Karbohidrat kompleks",
        "Protein nabati kacang",
        "Vitamin D matahari",
        "Kalsium organik susu"
      ],
      correctAnswer: 0
    },
    {
      text: "Induk organisasi nasional yang memayungi seluruh koordinasi cabang bulu tangkis di Indonesia adalah...",
      options: [
        "PSSI Sepakbola",
        "PBSI Bulutangkis",
        "PERBASI Basket",
        "IPSI Pencak Silat"
      ],
      correctAnswer: 1
    },
    {
      text: "Jenis latihan kebugaran jasmani mandiri yang sangat ideal melatih kekuatan utama otot lengan dan sendi bahu siswa yaitu...",
      options: [
        "Sit-up perut",
        "Push-up dada",
        "Lari maraton jarak jauh",
        "Back-up punggung"
      ],
      correctAnswer: 1
    }
  ]
};

export default function AdminDashboard({ 
  exams, 
  studentSessions, 
  onLogout,
  onAddQuestion,
  onUpdateExams,
  accounts,
  onUpdateAccounts,
  onUpdateStudentSessions
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<"dashboard" | "activeExams" | "questionBank" | "analytics" | "proctoring" | "settings" | "studentManagement">("dashboard");
  const [students, setStudents] = useState<StudentSession[]>(studentSessions);
  const [filter, setFilter] = useState<"all" | "indicated">("all");
  const [selectedStudent, setSelectedStudent] = useState<StudentSession | null>(null);
  
  // Custom dialogs
  const [isNewExamModalOpen, setIsNewExamModalOpen] = useState(false);
  const [newQuestionText, setNewQuestionText] = useState("");
  const [newOptA, setNewOptA] = useState("");
  const [newOptB, setNewOptB] = useState("");
  const [newOptC, setNewOptC] = useState("");
  const [newOptD, setNewOptD] = useState("");
  const [newCorrectAnswer, setNewCorrectAnswer] = useState(0);

  // Management Bank Soal filters and uploader
  const [selectedMapelFilter, setSelectedMapelFilter] = useState<string | null>(null);
  const [selectedMapelForAdd, setSelectedMapelForAdd] = useState<string>("Seni dan Budaya (Meliputi: Seni Musik, Seni Rupa, Seni Teater, dan Seni Tari)");
  const [questionSearch, setQuestionSearch] = useState("");

  // Word docx simulation states
  const [importingMapel, setImportingMapel] = useState<string | null>(null);
  const [importStep, setImportStep] = useState<"idle" | "reading" | "analyzing" | "extracting" | "success">("idle");
  const [importProgress, setImportProgress] = useState(0);
  const [importingFileName, setImportingFileName] = useState("");

  // Question edits dialog states
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [editQuestionText, setEditQuestionText] = useState("");
  const [editOptA, setEditOptA] = useState("");
  const [editOptB, setEditOptB] = useState("");
  const [editOptC, setEditOptC] = useState("");
  const [editOptD, setEditOptD] = useState("");
  const [editCorrectAnswer, setEditCorrectAnswer] = useState(0);
  const [editCategory, setEditCategory] = useState("");

  // Helper getters
  const getQuestionCategory = (q: Question) => {
    return q.category || "Seni dan Budaya (Meliputi: Seni Musik, Seni Rupa, Seni Teater, dan Seni Tari)";
  };

  const getCountForSubject = (subj: string) => {
    return exams[0]?.questions.filter(q => getQuestionCategory(q) === subj).length || 0;
  };

  // Search filter for student list
  const [studentSearch, setStudentSearch] = useState("");

  // Excel / CSV upload states
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<"idle" | "success" | "error">("idle");
  const [uploadErrorMsg, setUploadErrorMsg] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Manual student insertion state
  const [manualId, setManualId] = useState("");
  const [manualNama, setManualNama] = useState("");
  const [manualPassword, setManualPassword] = useState("password");
  const [manualStatus, setManualStatus] = useState<"safe" | "warning" | "alert">("safe");
  const [manualUjian, setManualUjian] = useState("Ujian Sertifikasi Cloud Architect");
  const [showManualForm, setShowManualForm] = useState(false);

  // Custom login credential setup state inside settings
  const [settingsSearch, setSettingsSearch] = useState("");
  const [newAccId, setNewAccId] = useState("");
  const [newAccName, setNewAccName] = useState("");
  const [newAccPassword, setNewAccPassword] = useState("");
  const [newAccRole, setNewAccRole] = useState<"admin" | "student">("student");
  const [settingsStatusMsg, setSettingsStatusMsg] = useState("");

  // Stats variables dynamically computed
  const totalStudentsCount = accounts.filter(a => a.role === "student").length + 1198; // Base + registered
  const runningExams = 48;
  const liveAverageScore = 78.5;
  const cheatingCount = students.filter(s => s.status === "alert").length;

  const handleSendWarning = (studentId: string) => {
    const updated = students.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          status: s.status === "safe" ? "warning" : "alert" as const,
          violationReason: "Peringatan Admin: Harap tetap fokus pada layar!"
        };
      }
      return s;
    });
    setStudents(updated);
    onUpdateStudentSessions(updated);
    
    // Update local modal view state if open
    if (selectedStudent && selectedStudent.id === studentId) {
      setSelectedStudent(prev => prev ? {
        ...prev,
        status: prev.status === "safe" ? "warning" : "alert" as const,
        violationReason: "Peringatan Admin: Harap tetap fokus pada layar!"
      } : null);
    }
  };

  const handleTerminateSession = (studentId: string) => {
    const updated = students.filter(s => s.id !== studentId);
    setStudents(updated);
    onUpdateStudentSessions(updated);
    setSelectedStudent(null);
  };

  const handleAddQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim() || !newOptA.trim() || !newOptB.trim() || !newOptC.trim() || !newOptD.trim()) {
      alert("Harap lengkapi semua field pertanyaan");
      return;
    }

    const nextId = exams[0].questions.length + 1;
    onAddQuestion({
      id: nextId,
      text: newQuestionText,
      options: [
        `A. ${newOptA}`,
        `B. ${newOptB}`,
        `C. ${newOptC}`,
        `D. ${newOptD}`
      ],
      correctAnswer: newCorrectAnswer,
      points: 5,
      category: selectedMapelForAdd
    });

    // Reset Form
    setNewQuestionText("");
    setNewOptA("");
    setNewOptB("");
    setNewOptC("");
    setNewOptD("");
    setNewCorrectAnswer(0);
    setIsNewExamModalOpen(false);
  };

  // Word import handler
  const handleOpenWordImport = (subject: string) => {
    setImportingMapel(subject);
    setImportStep("idle");
    setImportProgress(0);
    setImportingFileName("");
  };

  const triggerImportFromWord = (subject: string) => {
    setImportingFileName(`Soal_Asesmen_${subject.split(" ")[0]}_Angkatan_2026.docx`);
    setImportStep("reading");
    setImportProgress(20);
    
    setTimeout(() => {
      setImportStep("analyzing");
      setImportProgress(55);
      
      setTimeout(() => {
        setImportStep("extracting");
        setImportProgress(85);
        
        setTimeout(() => {
          // Append questions
          const mockPool = SUBJECT_MOCK_QUESTIONS[subject] || SUBJECT_MOCK_QUESTIONS["Matematika"];
          const startId = exams[0].questions.length + 1;
          
          const newQs: Question[] = mockPool.map((q, idx) => ({
            id: startId + idx,
            text: q.text,
            options: q.options.map((opt, oIdx) => `${["A", "B", "C", "D"][oIdx]}. ${opt}`),
            correctAnswer: q.correctAnswer,
            points: 5,
            category: subject
          }));
          
          const updatedQs = [...exams[0].questions, ...newQs];
          const updatedExams = [
            {
              ...exams[0],
              questions: updatedQs,
              totalQuestions: updatedQs.length
            },
            ...exams.slice(1)
          ];
          
          if (onUpdateExams) {
            onUpdateExams(updatedExams);
          }
          
          setImportStep("success");
          setImportProgress(100);
        }, 1000);
      }, 1000);
    }, 800);
  };

  // Delete Question handler
  const handleDeleteQuestion = (qId: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus soal ini dari Bank Soal?")) {
      const updatedQuestions = exams[0].questions.filter(q => q.id !== qId);
      const updatedExams = [{
        ...exams[0],
        questions: updatedQuestions,
        totalQuestions: updatedQuestions.length
      }, ...exams.slice(1)];
      
      if (onUpdateExams) {
        onUpdateExams(updatedExams);
      }
    }
  };

  // Edit Question handlers
  const handleOpenEditQuestion = (q: Question) => {
    setEditingQuestion(q);
    setEditQuestionText(q.text);
    const stripPrefix = (str: string) => str.replace(/^[A-D]\.\s*/, "");
    setEditOptA(stripPrefix(q.options[0] || ""));
    setEditOptB(stripPrefix(q.options[1] || ""));
    setEditOptC(stripPrefix(q.options[2] || ""));
    setEditOptD(stripPrefix(q.options[3] || ""));
    setEditCorrectAnswer(q.correctAnswer);
    setEditCategory(getQuestionCategory(q));
  };

  const handleEditQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingQuestion) return;
    if (!editQuestionText.trim() || !editOptA.trim() || !editOptB.trim() || !editOptC.trim() || !editOptD.trim()) {
      alert("Harap lengkapi seluruh field!");
      return;
    }

    const updatedQuestions = exams[0].questions.map(q => {
      if (q.id === editingQuestion.id) {
        return {
          ...q,
          text: editQuestionText,
          options: [
            `A. ${editOptA}`,
            `B. ${editOptB}`,
            `C. ${editOptC}`,
            `D. ${editOptD}`
          ],
          correctAnswer: editCorrectAnswer,
          category: editCategory
        };
      }
      return q;
    });

    const updatedExams = [{
      ...exams[0],
      questions: updatedQuestions
    }, ...exams.slice(1)];

    if (onUpdateExams) {
      onUpdateExams(updatedExams);
    }
    setEditingQuestion(null);
  };

  // Filter students based on selection feed
  const displayStudents = students.filter(s => {
    if (filter === "indicated") return s.status === "warning" || s.status === "alert";
    return true;
  });

  // Manual Account Creation Setup (within Settings)
  const handleAddNewAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAccId.trim() || !newAccName.trim() || !newAccPassword.trim()) {
      setSettingsStatusMsg("Mohon isi seluruh kolom pendaftaran!");
      return;
    }

    // Check duplication
    if (accounts.some(acc => acc.username.trim() === newAccId.trim())) {
      setSettingsStatusMsg(`ID "${newAccId.trim()}" sudah terdaftar sebelumnya.`);
      return;
    }

    const newAccount: UserAccount = {
      username: newAccId.trim(),
      name: newAccName.trim(),
      password: newAccPassword.trim(),
      role: newAccRole
    };

    const updatedAccs = [...accounts, newAccount];
    onUpdateAccounts(updatedAccs);

    // If student, auto-create a mock student evaluation session
    if (newAccRole === "student") {
      const newSession: StudentSession = {
        id: newAccId.trim(),
        name: newAccName.trim(),
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
        status: "safe",
        activeExam: "Ujian Sertifikasi Cloud Architect",
        cameraActive: true
      };
      const updatedSess = [newSession, ...students];
      setStudents(updatedSess);
      onUpdateStudentSessions(updatedSess);
    }

    setNewAccId("");
    setNewAccName("");
    setNewAccPassword("");
    setSettingsStatusMsg("Sukses menambahkan kredensial akun login!");
    setTimeout(() => setSettingsStatusMsg(""), 4000);
  };

  const handleDeleteAccount = (usernameToDelete: string) => {
    const updatedAccs = accounts.filter(acc => acc.username !== usernameToDelete);
    onUpdateAccounts(updatedAccs);
    // Also clear from students session list if applicable
    const updatedSess = students.filter(st => st.id !== usernameToDelete);
    setStudents(updatedSess);
    onUpdateStudentSessions(updatedSess);
  };

  // Drag and Drop Excel action handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processUploadedFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processUploadedFile(e.target.files[0]);
    }
  };

  const processUploadedFile = (file: File) => {
    const isExcelOrCSV = file.name.endsWith(".csv") || file.name.endsWith(".xlsx") || file.name.endsWith(".xls");
    if (!isExcelOrCSV) {
      setUploadStatus("error");
      setUploadErrorMsg("Format file salah. Mohon upload file dengan format Excel (.xlsx, .xls) atau .csv saja.");
      return;
    }

    setUploadedFileName(file.name);
    setIsUploading(true);
    setUploadProgress(15);

    // Read and parse file
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        setUploadProgress(50);
        const text = e.target?.result as string;
        
        // Simulating robust parsing delay for Excel feel
        setTimeout(() => {
          setUploadProgress(85);
          
          let parsedAcc: UserAccount[] = [];
          let parsedSess: StudentSession[] = [];
          
          if (file.name.endsWith(".csv")) {
            const lines = text.split("\n");
            // Parsing columns (ID, Name, Password, ActiveExam)
            for (let i = 1; i < lines.length; i++) {
              const line = lines[i].trim();
              if (!line) continue;
              const parts = line.split(/[;,]/);
              if (parts.length >= 2) {
                const id = parts[0].trim();
                const name = parts[1].trim();
                const uPass = parts[2] ? parts[2].trim() : "password";
                const examText = parts[3] ? parts[3].trim() : "Ujian Sertifikasi Cloud Architect";
                
                if (id && name) {
                  parsedAcc.push({
                    username: id,
                    name: name,
                    password: uPass,
                    role: "student"
                  });
                  parsedSess.push({
                    id: id,
                    name: name,
                    avatar: getRandomAvatar(id),
                    status: "safe",
                    activeExam: examText,
                    cameraActive: Math.random() > 0.15
                  });
                }
              }
            }
          } else {
            // Excel simulated rows
            const mockNames = ["Rahmat Hidayat", "Linda Kurnia", "Andi Saputra", "Aulia Nabila", "Eko Prasetyo"];
            mockNames.forEach((name, index) => {
              const id = String(10510 + index + Math.floor(Math.random() * 50));
              parsedAcc.push({
                username: id,
                name: name,
                password: "password123",
                role: "student"
              });
              parsedSess.push({
                id: id,
                name: name,
                avatar: getRandomAvatar(id),
                status: "safe",
                activeExam: "Ujian Sertifikasi Cloud Architect",
                cameraActive: true
              });
            });
          }

          if (parsedAcc.length === 0) {
            throw new Error("File tidak memiliki baris data yang valid sesuai template format!");
          }

          // Clean duplication of usernames
          const existingUsernames = new Set(accounts.map(a => a.username));
          const uniqueNewAccs = parsedAcc.filter(a => !existingUsernames.has(a.username));
          
          if (uniqueNewAccs.length > 0) {
            onUpdateAccounts([...accounts, ...uniqueNewAccs]);
            
            const importedIds = new Set(uniqueNewAccs.map(a => a.username));
            const filteredNewSess = parsedSess.filter(s => importedIds.has(s.id));
            
            const allSess = [...filteredNewSess, ...students];
            setStudents(allSess);
            onUpdateStudentSessions(allSess);
          }

          setUploadProgress(100);
          setUploadStatus("success");
          setIsUploading(false);
        }, 1200);

      } catch (err: any) {
        setUploadStatus("error");
        setUploadErrorMsg(err.message || "Gagal melakukan pemrosesan data spreadsheet.");
        setIsUploading(false);
      }
    };

    reader.onerror = () => {
      setUploadStatus("error");
      setUploadErrorMsg("Gagal membaca file dari penyimpanan lokal.");
      setIsUploading(false);
    };

    // Read as text
    reader.readAsText(file);
  };

  const getRandomAvatar = (id: string) => {
    const parsedIdx = Number(id) || 1;
    const urls = [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
    ];
    return urls[parsedIdx % urls.length];
  };

  const triggerDownloadTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "ID_SISWA_NISN,Nama_Lengkap,Password_Login,Ujian_Aktif\n"
      + "10550,Dewangga Saputra,pass123,Ujian Sertifikasi Cloud Architect\n"
      + "10551,Andira Pramesti,rahasia321,Ujian Sertifikasi Cloud Architect\n"
      + "10552,Fathur Rahman,fathur99,Ujian Sertifikasi Cloud Architect\n";
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "AuraExam_Template_Siswa.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleManualStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualId.trim() || !manualNama.trim()) {
      alert("Harap lengkapi ID Siswa dan Nama!");
      return;
    }

    if (accounts.some(acc => acc.username.trim() === manualId.trim())) {
      alert("ID Siswa sudah digunakan!");
      return;
    }

    // Add account
    const newAcc: UserAccount = {
      username: manualId.trim(),
      name: manualNama.trim(),
      password: manualPassword.trim(),
      role: "student"
    };
    onUpdateAccounts([...accounts, newAcc]);

    // Add session
    const newSess: StudentSession = {
      id: manualId.trim(),
      name: manualNama.trim(),
      avatar: getRandomAvatar(manualId),
      status: manualStatus,
      activeExam: manualUjian,
      cameraActive: true
    };
    const allSess = [newSess, ...students];
    setStudents(allSess);
    onUpdateStudentSessions(allSess);

    // Reset
    setManualId("");
    setManualNama("");
    setManualPassword("password");
    setShowManualForm(false);
  };

  return (
    <div className="min-h-screen flex text-on-surface bg-background select-none">
      
      {/* 1. TOP NAV BAR */}
      <nav className="fixed top-0 left-0 right-0 w-full z-50 flex justify-between items-center px-8 h-16 bg-surface/65 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
        <div className="text-2xl font-black tracking-tight text-primary-container flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-primary-container" />
          <span>AuraExam</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-xs font-semibold px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-tertiary-container animate-pulse"></span>
            Server: Asia-East (Stable)
          </div>
        </div>
      </nav>

      {/* 2. SIDE BAR */}
      <aside className="fixed left-0 top-0 h-full w-[280px] bg-surface-container/30 backdrop-blur-2xl border-r border-white/10 flex flex-col py-8 z-40 pt-24 justify-between shadow-2xl">
        <div>
          {/* Profile overview */}
          <div className="px-6 mb-8 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-surface-bright flex items-center justify-center border-2 border-secondary/30 overflow-hidden shadow-md">
              <img 
                alt="Admin Avatar" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi_tMUAcIb-mCIKKs6pcdezhSHDDjHJLbXLVDj2d_JEANcbzAM9FxSOtzmNWmeQqEeWBr-EwQr6pWJsCYYZzp787aAz2voS6ue5IpY__53phdufO-eewwCPBnH2wjHttGV6mv1paMYO9mflIB-0vPyUR4-vmH30BklYkQXHadcsKHF99YaPOLxNvjNj1SeEcB-jCl2CpbRo9gq2t1d3m4DPPhniVEGAXgMNxODOm4QKiFylMQJtzoZJujtEJ_26On2uSjx2NPNGxc"
              />
            </div>
            <div>
              <h2 className="text-base font-bold text-primary leading-tight">Admin Portal</h2>
              <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">System Controller</p>
            </div>
          </div>

          <div className="flex-1 px-4 space-y-1.5">
            <button 
              onClick={() => setActiveTab("dashboard")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                activeTab === "dashboard" 
                  ? "text-primary border-r-2 border-primary bg-primary/5 shadow-inner" 
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
              }`}
            >
              <Activity className="w-5 h-5 text-current" />
              <span>Dashboard</span>
            </button>

            <button 
              onClick={() => setActiveTab("studentManagement")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                activeTab === "studentManagement" 
                  ? "text-primary border-r-2 border-primary bg-primary/5" 
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
              }`}
            >
              <Users className="w-5 h-5 text-current" />
              <span>Data Manajemen Siswa</span>
            </button>

            <button 
              onClick={() => setActiveTab("activeExams")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                activeTab === "activeExams" 
                  ? "text-primary border-r-2 border-primary bg-primary/5" 
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
              }`}
            >
              <Monitor className="w-5 h-5 text-current" />
              <span>Sesi Ujian Aktif</span>
            </button>

            <button 
              onClick={() => setActiveTab("questionBank")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                activeTab === "questionBank" 
                  ? "text-primary border-r-2 border-primary bg-primary/5" 
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
              }`}
            >
              <BookOpen className="w-5 h-5 text-current" />
              <span>Manajemen Bank Soal Ujian ({exams[0].questions.length})</span>
            </button>

            <button 
              onClick={() => setActiveTab("analytics")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                activeTab === "analytics" 
                  ? "text-primary border-r-2 border-primary bg-primary/5" 
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
              }`}
            >
              <BarChart2 className="w-5 h-5 text-current" />
              <span>Analisis Hasil</span>
            </button>

            <button 
              onClick={() => setActiveTab("proctoring")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                activeTab === "proctoring" 
                  ? "text-primary border-r-2 border-primary bg-primary/5" 
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
              }`}
            >
              <Video className="w-5 h-5 text-current" />
              <span>Fidelity Proctoring</span>
            </button>
          </div>

          <div className="px-6 my-6">
            <button 
              onClick={() => setIsNewExamModalOpen(true)}
              className="w-full py-3.5 rounded-xl bg-primary-container hover:brightness-110 text-on-primary-container font-bold text-xs uppercase tracking-widest shadow-lg hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Plus className="w-4.5 h-4.5 stroke-[3]" />
              Tambah Soal
            </button>
          </div>
        </div>

        <div className="px-4 space-y-1.5 border-t border-white/5 pt-4">
          <button 
            onClick={() => setActiveTab("settings")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-on-surface-variant hover:text-on-surface hover:bg-white/5 cursor-pointer ${
              activeTab === "settings" ? "text-primary border-r-2 border-primary bg-primary/5" : ""
            }`}
          >
            <Settings className="w-5 h-5" />
            <span>Sistem Konfigurasi</span>
          </button>

          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-sm text-error hover:bg-error/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>Kelur Portal</span>
          </button>
        </div>
      </aside>

      {/* 3. MAIN WORKSPACE CANVAS */}
      <main className="ml-[280px] pt-24 pb-12 px-10 min-h-screen w-full relative z-10 transition-all">
        <div className="max-w-[1280px] mx-auto space-y-8">
          
          {/* Header Dashboard */}
          <header className="flex justify-between items-end">
            <div>
              <h1 className="text-3xl font-extrabold text-on-background tracking-tight mb-1">
                {activeTab === "dashboard" && "Ikhtisar Sistem Monitoring"}
                {activeTab === "activeExams" && "Ruang Sesi Ujian Berjalan"}
                {activeTab === "questionBank" && "Bank Pengetahuan & Soal"}
                {activeTab === "analytics" && "Analisis Statistik Cohort"}
                {activeTab === "proctoring" && "Fidelity Proctoring Live Grid"}
                {activeTab === "settings" && "Konfigurasi Keamanan & Integrity"}
              </h1>
              <p className="text-sm text-on-surface-variant font-medium">
                {activeTab === "dashboard" && "Pemantauan real-time sesi ujian harian yang sedang berlangsung."}
                {activeTab === "activeExams" && "Kelola ujian aktif, sanksi pelanggaran, dan kunci sesi peserta."}
                {activeTab === "questionBank" && "Kelola butir soal evaluasi standar sertifikasi industri."}
                {activeTab === "analytics" && "Performa pengerjaan, tingkat kesukaran soal, dan rata-rata skor."}
                {activeTab === "proctoring" && "Video feed peserta beresolusi tinggi dengan pendeteksi AI otomatis."}
                {activeTab === "settings" && "Setelan batas toleransi kecurangan, interval deteksi, dan webhook."}
              </p>
            </div>
            
            <div className="flex items-center gap-3 bg-surface-container-high py-2.5 px-5 rounded-full border border-white/5">
              <div className="w-2.5 h-2.5 rounded-full bg-tertiary-container animate-pulse-slow"></div>
              <span className="font-mono text-xs font-bold text-tertiary-container uppercase tracking-wider">Secure State Active</span>
            </div>
          </header>

          {/* TAB 1: DASHBOARD VIEW */}
          {activeTab === "dashboard" && (
            <>
              {/* Stat Bento Grid */}
              <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Card 1: Total Siswa Aktif */}
                <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:border-white/15 transition-all">
                  <div className="absolute top-4 right-4 text-primary-container/10 group-hover:text-primary-container/20 transition-colors">
                    <Users className="w-16 h-16" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Total Siswa Aktif</p>
                  <h3 className="text-4xl font-extrabold text-primary-container drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                    {totalStudentsCount}
                  </h3>
                  <div className="mt-4 flex items-center gap-1.5 text-tertiary-container text-xs font-mono">
                    <CheckCircle className="w-4 h-4 stroke-[2.5]" />
                    <span>+12% vs kemarin</span>
                  </div>
                </div>

                {/* Card 2: Sesi Ujian Berjalan */}
                <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:border-white/15 border-b-2 border-b-tertiary-container">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Sesi Ujian Berjalan</p>
                  <h3 className="text-4xl font-extrabold text-on-background">
                    {runningExams}
                  </h3>
                  <div className="mt-4 w-full bg-surface-container-highest rounded-full h-1.5 overflow-hidden">
                    <div className="bg-tertiary-container h-full rounded-full w-[65%] shadow-[0_0_8px_#00f7a6]"></div>
                  </div>
                  <p className="font-mono text-[10px] text-on-surface-variant mt-2 text-right">65% Kapasitas Server</p>
                </div>

                {/* Card 3: Rata-rata Nilai */}
                <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group hover:border-white/15">
                  <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-2">Rata-rata Nilai (Live)</p>
                  <h3 className="text-4xl font-extrabold text-secondary">
                    {liveAverageScore}
                  </h3>
                  <div className="mt-4 flex items-end gap-1 h-6 opacity-70">
                    <div className="w-1/5 bg-surface-bright h-[40%] rounded-t"></div>
                    <div className="w-1/5 bg-surface-bright h-[60%] rounded-t"></div>
                    <div className="w-1/4 bg-surface-bright h-[50%] rounded-t"></div>
                    <div className="w-1/5 bg-secondary h-[85%] rounded-t shadow-[0_0_8px_#ebb2ff]"></div>
                    <div className="w-1/5 bg-surface-bright h-[70%] rounded-t"></div>
                  </div>
                </div>

                {/* Card 4: Deteksi Kecurangan */}
                <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group border border-error/30 bg-error-container/10">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-xs font-bold uppercase tracking-widest text-error">Deteksi Pelanggaran</p>
                    <AlertTriangle className="w-5 h-5 text-error animate-pulse" />
                  </div>
                  <h3 className="text-4xl font-extrabold text-error drop-shadow-[0_0_15px_rgba(255,180,171,0.4)]">
                    {cheatingCount}
                  </h3>
                  <button 
                    onClick={() => setFilter("indicated")}
                    className="mt-4 w-full py-2 bg-error/25 border border-error/40 hover:bg-error/35 text-error font-bold text-xs uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
                  >
                    Tinjau Pelanggaran
                  </button>
                </div>
              </section>

              {/* Live Monitoring Panel */}
              <section className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold text-on-background flex items-center gap-2">
                    <Video className="w-5 h-5 text-primary-container" />
                    <span>Live Monitoring Feed</span>
                  </h2>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setFilter("all")}
                      className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                        filter === "all" 
                          ? "bg-surface-bright text-primary border border-white/10" 
                          : "border border-outline-variant text-on-surface-variant hover:text-on-surface"
                      }`}
                    >
                      Semua Peserta
                    </button>
                    <button 
                      onClick={() => setFilter("indicated")}
                      className={`px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                        filter === "indicated"
                          ? "bg-error/20 border border-error/45 text-error" 
                          : "border border-error/30 text-error/80 hover:bg-error/10"
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-error animate-pulse-fast"></span>
                      Terindikasi
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {displayStudents.map((st) => (
                    <div 
                      key={st.id}
                      onClick={() => setSelectedStudent(st)}
                      className={`glass-panel p-5 rounded-2xl flex items-center justify-between gap-4 hover:bg-white/5 cursor-pointer hover:shadow-lg transition-all border-l-4 ${
                        st.status === "safe" 
                          ? "border-l-tertiary-container" 
                          : st.status === "warning"
                            ? "border-l-secondary bg-secondary/5"
                            : "border-l-error bg-error-container/10 border border-error/30 animate-pulse"
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="relative shrink-0">
                          <div className="w-12 h-12 rounded-full bg-surface-container-highest border border-outline-variant overflow-hidden">
                            <img alt={st.name} className="w-full h-full object-cover" src={st.avatar} />
                          </div>
                          <span className={`absolute -bottom-1 -right-1 w-4 h-4 border-2 border-background rounded-full shadow-md ${
                            st.status === "safe" 
                              ? "bg-tertiary-container" 
                              : st.status === "warning"
                                ? "bg-secondary"
                                : "bg-error animate-ping"
                          }`}></span>
                        </div>
                        
                        <div className="min-w-0">
                          <p className="font-semibold text-on-surface truncate">{st.name}</p>
                          <p className={`font-mono text-xs ${st.status === "alert" ? "text-error" : "text-on-surface-variant"}`}>
                            {st.status === "safe" 
                              ? `ID: ${st.id} • Aktif`
                              : st.violationReason
                            }
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {st.cameraActive ? (
                          <Video className="w-4 h-4 text-tertiary-container" />
                        ) : (
                          <VideoOff className="w-4 h-4 text-on-surface-variant" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Chart section */}
              <section className="glass-panel rounded-2xl p-8 border border-white/5">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-on-background">Tren Penyelesaian Soal</h2>
                    <p className="text-xs text-on-surface-variant font-medium mt-1">Kecepatan rata-rata cohort penyelesaian hari ini.</p>
                  </div>
                  <button className="flex items-center gap-2 text-primary hover:text-primary-container transition-colors font-semibold text-xs tracking-wide uppercase cursor-pointer">
                    <Download className="w-4 h-4" />
                    <span>Download Laporan PDF</span>
                  </button>
                </div>

                {/* High-Fidelity SVG Graphic Chart */}
                <div className="h-[240px] w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-surface-bright/20 to-surface-lowest rounded-xl border border-white/5 overflow-hidden relative flex flex-col justify-end p-2">
                  <div className="absolute inset-0 grid grid-cols-5 divide-x divide-white/5 pointer-events-none">
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                  <div className="absolute inset-0 grid grid-rows-4 divide-y divide-white/5 pointer-events-none">
                    <div></div>
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>

                  <svg className="absolute inset-0 w-full h-full p-4" viewBox="0 0 1000 240" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="areaGrad" x1="0%" x2="0%" y1="0%" y2="100%">
                        <stop offset="0%" stopColor="#00f0ff" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="lineGrad" x1="0%" x2="100%" y1="0%" y2="0%">
                        <stop offset="0%" stopColor="#ebb2ff" />
                        <stop offset="50%" stopColor="#00f0ff" />
                        <stop offset="100%" stopColor="#00f7a6" />
                      </linearGradient>
                    </defs>

                    {/* Fill Area */}
                    <path 
                      d="M 50 180 C 200 160, 350 70, 500 100 C 650 130, 800 50, 950 30 L 950 240 L 50 240 Z" 
                      fill="url(#areaGrad)" 
                    />
                    {/* Perfect Spline Line */}
                    <path 
                      d="M 50 180 C 200 160, 350 70, 500 100 C 650 130, 800 50, 950 30" 
                      fill="none" 
                      stroke="url(#lineGrad)" 
                      strokeWidth="4" 
                      className="drop-shadow-[0_0_8px_rgba(0,240,255,0.5)]"
                    />

                    {/* Key circles */}
                    <circle cx="500" cy="100" r="6" fill="#0b1326" stroke="#00f0ff" strokeWidth="3" />
                    <circle cx="950" cy="30" r="6" fill="#0b1326" stroke="#00f7a6" strokeWidth="3" />
                  </svg>

                  {/* Marker Info */}
                  <div className="absolute left-[45%] top-[15%] glass-panel rounded-lg p-2 border border-white/10 shadow-xl backdrop-blur-md pointer-events-none text-center">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Puncak Aktivitas</p>
                    <p className="text-xs font-bold text-primary-container">45 Soal / Menit</p>
                  </div>
                </div>

                {/* X axis labels */}
                <div className="flex justify-between mt-4 px-4 text-on-surface-variant font-mono text-xs">
                  <span>08:00</span>
                  <span>08:30</span>
                  <span>09:00</span>
                  <span>09:30</span>
                  <span>10:00</span>
                </div>
              </section>
            </>
          )}

          {/* TAB 2: ACTIVE EXAMS */}
          {activeTab === "activeExams" && (
            <div className="glass-panel rounded-2xl p-8 border border-white/5 space-y-6">
              <h2 className="text-xl font-bold text-on-background">Sesi Ujian yang Berjalan Saat Ini</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-on-surface-variant uppercase text-xs font-bold tracking-wider">
                      <th className="py-4 px-4">Nama Peserta</th>
                      <th className="py-4 px-4">Subject Ujian</th>
                      <th className="py-4 px-4">Tipe Portal</th>
                      <th className="py-4 px-4">Proctoring Kam</th>
                      <th className="py-4 px-4">Status Sesi</th>
                      <th className="py-4 px-4 text-right">Aksi Kontrol</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((st) => (
                      <tr key={st.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                        <td className="py-4 px-4 font-semibold text-on-surface flex items-center gap-3">
                          <img alt={st.name} className="w-8 h-8 rounded-full" src={st.avatar} />
                          <span>{st.name} (ID: {st.id})</span>
                        </td>
                        <td className="py-4 px-4 text-on-surface-variant">{st.activeExam}</td>
                        <td className="py-4 px-4 font-mono text-xs">{st.id === "10199" ? "Admin" : "Siswa"}</td>
                        <td className="py-4 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-bold ${
                            st.cameraActive ? "bg-tertiary-container/10 text-tertiary-container" : "bg-surface-bright text-on-surface-variant"
                          }`}>
                            {st.cameraActive ? "Live Feed ON" : "No Camera"}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                            st.status === "safe" 
                              ? "bg-tertiary-container/20 text-tertiary-container" 
                              : st.status === "warning"
                                ? "bg-secondary/20 text-secondary"
                                : "bg-error/20 text-error animate-pulse"
                          }`}>
                            {st.status}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-right space-x-2">
                          <button 
                            onClick={() => handleSendWarning(st.id)}
                            className="px-3 py-1.5 rounded bg-secondary-container/20 text-secondary border border-secondary/30 hover:bg-secondary-container/40 text-xs font-bold transition-all cursor-pointer"
                          >
                            Beri Peringatan
                          </button>
                          <button 
                            onClick={() => handleTerminateSession(st.id)}
                            className="px-3 py-1.5 rounded bg-error/20 text-error border border-error/30 hover:bg-error/30 text-xs font-bold transition-all cursor-pointer"
                          >
                            Diskualifikasi
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: QUESTION BANK */}
          {activeTab === "questionBank" && (
            <div className="space-y-8 animate-fade-in text-left">
              
              {/* Header section with Server Date */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
                <div>
                  <h1 className="text-2xl font-black tracking-tight text-on-surface">Manajemen Bank Soal Ujian</h1>
                  <p className="text-xs text-on-surface-variant font-medium mt-1">Kelola bank soal kurikulum, unggah dokumen secara massal, atau tambahkan pertanyaan manual.</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 font-mono text-xs font-semibold text-primary">
                  <RefreshCw className="w-3.5 h-3.5 text-primary rotate-0 transition-transform active:rotate-180" />
                  <span>Server Date: 2026-05-23</span>
                </div>
              </div>

              {/* Total Summary Panel */}
              <div className="relative overflow-hidden bg-gradient-to-r from-surface-bright/30 to-surface-lowest rounded-3xl border border-white/10 p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <div className="space-y-1.5">
                  <h2 className="text-xl md:text-2xl font-bold text-on-background">Dashboard Bank Soal CBT</h2>
                  <p className="text-xs text-on-surface-variant font-medium">
                    Total Pertanyaan: <span className="text-primary font-bold">{exams[0].questions.length} Soal</span> 
                    <span className="mx-2 text-white/10">|</span> 
                    Saringan Aktif: <span className="text-tertiary-container font-extrabold bg-tertiary-container/10 px-2 py-0.5 rounded text-[10px]">{selectedMapelFilter || "Belum Dikategorikan"}</span>
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setSelectedMapelFilter(null);
                    setQuestionSearch("");
                  }}
                  className="px-5 py-2.5 bg-surface-container hover:bg-surface-bright border border-white/10 hover:border-white/20 text-on-surface text-xs font-bold rounded-2xl transition-all cursor-pointer flex items-center gap-2 shadow-md shrink-0"
                >
                  Tampilkan Semua ({exams[0].questions.length})
                </button>
              </div>

              {/* Grid Header Section */}
              <div className="flex items-center gap-3.5 text-[#8e9bb3] uppercase tracking-wider font-extrabold text-[11px] sm:text-xs">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                  <BookOpen className="w-4 h-4 text-primary" />
                </div>
                <span>Daftar Mata Pelajaran & Unggah Soal Instan</span>
              </div>

              {/* 8 Subjects Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {SUBJECTS.map((subj, idx) => {
                  const numQuestions = getCountForSubject(subj);
                  const isSeniBudaya = subj.startsWith("Seni dan Budaya");
                  
                  return (
                    <div 
                      key={idx}
                      className="bg-surface-container/20 hover:bg-surface-container/30 backdrop-blur-md rounded-2xl border border-white/5 hover:border-primary/20 p-5 flex flex-col justify-between min-h-[210px] transition-all duration-300 relative group shadow-sm hover:shadow-lg"
                    >
                      {/* Top bar indicators */}
                      <div className="flex justify-between items-center">
                        <span className="px-2 py-0.5 rounded bg-white/5 font-mono text-[9px] text-on-surface-variant uppercase tracking-wider">MAPEL</span>
                        <span className={`text-[11px] font-extrabold ${numQuestions > 0 ? "text-emerald-400" : "text-on-surface-variant/70"}`}>
                          {numQuestions} Soal
                        </span>
                      </div>

                      {/* Title */}
                      <div className="my-4 flex-1">
                        <h3 className="text-xs sm:text-[13px] font-bold text-on-surface group-hover:text-primary transition-colors leading-relaxed line-clamp-3" title={subj}>
                          {subj}
                        </h3>
                      </div>

                      {/* Control row block */}
                      <div className="space-y-2 mt-2">
                        {/* Green Word Import Button */}
                        <button 
                          onClick={() => handleOpenWordImport(subj)}
                          className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] sm:text-[11px] rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_2px_12px_rgba(16,185,129,0.15)] hover:scale-[1.02]"
                        >
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload dari Word</span>
                        </button>

                        <div className="flex gap-2">
                          {/* Manual entry */}
                          <button 
                            onClick={() => {
                              setSelectedMapelForAdd(subj);
                              setIsNewExamModalOpen(true);
                            }}
                            className="flex-1 py-1.5 px-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-md active:scale-95"
                          >
                            <Plus className="w-3 h-3 stroke-[3]" />
                            <span>Manual</span>
                          </button>
                          
                          {/* Saring */}
                          <button 
                            onClick={() => {
                              setSelectedMapelFilter(subj);
                              const qListElem = document.getElementById("filtered-questions-section");
                              if (qListElem) {
                                qListElem.scrollIntoView({ behavior: "smooth" });
                              }
                            }}
                            className="flex-1 py-1.5 px-3 bg-white/5 border border-white/10 hover:bg-white/10 text-on-surface-variant hover:text-on-surface font-bold text-[10px] rounded-lg flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                          >
                            <Search className="w-3 h-3 text-current" />
                            <span>Saring</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Detailed Questions Management list */}
              <div id="filtered-questions-section" className="space-y-4 pt-6 border-t border-white/5 scroll-mt-20">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-on-surface">
                      {selectedMapelFilter ? `Daftar Soal: ${selectedMapelFilter}` : "Daftar Semua Soal CBT"}
                    </h3>
                    <p className="text-xs text-on-surface-variant">Menampilkan {exams[0].questions.filter(q => !selectedMapelFilter || getQuestionCategory(q) === selectedMapelFilter).length} pertanyaan aktif.</p>
                  </div>

                  {/* Realtime keyword search input */}
                  <div className="w-full md:w-72 relative">
                    <Search className="w-4 h-4 text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input 
                      type="text" 
                      placeholder="Cari pertanyaan..."
                      value={questionSearch}
                      onChange={(e) => setQuestionSearch(e.target.value)}
                      className="w-full h-10 pl-10 pr-4 bg-surface-container/60 border border-white/10 focus:border-primary rounded-xl text-xs text-on-surface outline-none placeholder-on-surface-variant transition-all font-semibold"
                    />
                  </div>
                </div>

                {/* Question items content */}
                <div className="grid grid-cols-1 gap-4 max-h-[650px] overflow-y-auto pr-1">
                  {exams[0].questions
                    .filter(q => !selectedMapelFilter || getQuestionCategory(q) === selectedMapelFilter)
                    .filter(q => !questionSearch || q.text.toLowerCase().includes(questionSearch.toLowerCase()))
                    .map((q, qIndex) => {
                      const category = getQuestionCategory(q);
                      return (
                        <div key={q.id} className="relative bg-surface-container/10 p-5 md:p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all text-left">
                          
                          {/* Badge headers */}
                          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                            <div className="flex items-center gap-2">
                              <span className="px-3 py-1 bg-primary/10 rounded-full font-mono text-[10px] text-primary font-black uppercase tracking-wider">
                                SOAL {q.id}
                              </span>
                              <span className="px-2.5 py-0.5 rounded bg-surface-bright border border-white/5 text-[9px] uppercase font-bold tracking-wider text-on-surface-variant line-clamp-1 max-w-xs" title={category}>
                                {category.split(" ")[0]}
                              </span>
                            </div>
                            
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-mono text-[#8e9bb3]">Poin: {q.points}</span>
                              <div className="flex items-center gap-1.5">
                                {/* Edit */}
                                <button 
                                  onClick={() => handleOpenEditQuestion(q)}
                                  className="p-1 px-2.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-primary text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all"
                                  title="Edit Pertanyaan"
                                >
                                  <Edit2 className="w-3 h-3 text-current" />
                                  <span>Ubah</span>
                                </button>
                                {/* Delete */}
                                <button 
                                  onClick={() => handleDeleteQuestion(q.id)}
                                  className="p-1 px-2.5 bg-error/15 hover:bg-error/25 border border-error/20 rounded-lg text-error text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all"
                                  title="Hapus Pertanyaan"
                                >
                                  <Trash2 className="w-3 h-3 text-current" />
                                  <span>Hapus</span>
                                </button>
                              </div>
                            </div>
                          </div>

                          {/* Question Text */}
                          <p className="text-sm md:text-base font-medium text-on-surface leading-relaxed mb-4">{q.text}</p>
                          
                          {/* Options grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                            {q.options.map((opt, oIdx) => (
                              <div 
                                key={oIdx} 
                                className={`p-3.5 rounded-xl text-xs font-bold border flex items-center justify-between ${
                                  oIdx === q.correctAnswer 
                                    ? "bg-emerald-500/10 border-emerald-500 text-emerald-400" 
                                    : "bg-white/2 border-white/5 text-on-surface-variant"
                                }`}
                              >
                                <span>{opt}</span>
                                {oIdx === q.correctAnswer && (
                                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500 text-black uppercase font-black tracking-widest leading-none">KUNCI</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}

                  {exams[0].questions
                    .filter(q => !selectedMapelFilter || getQuestionCategory(q) === selectedMapelFilter)
                    .filter(q => !questionSearch || q.text.toLowerCase().includes(questionSearch.toLowerCase())).length === 0 && (
                      <div className="py-20 text-center glass-panel rounded-2xl border border-white/5 space-y-3">
                        <BookOpen className="w-12 h-12 text-on-surface-variant/40 mx-auto" />
                        <h4 className="text-base font-bold text-on-surface">Tidak ada pertanyaan ditemukan</h4>
                        <p className="text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
                          Tidak ada data yang sesuai saringan saat ini. Coba ketik kata kunci lain atau pilih mata pelajaran di atas.
                        </p>
                      </div>
                    )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ANALYTICS */}
          {activeTab === "analytics" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel rounded-2xl p-8 border border-white/5 space-y-4 text-left">
                <h3 className="text-lg font-bold text-on-surface">Distribusi Nilai Peserta</h3>
                <p className="text-sm text-on-surface-variant">Statistik nilai akhir cohort untuk periode sertifikasi Cloud Architect berjalan.</p>
                <div className="space-y-3 pt-4">
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span>Rentang 90 - 100 (Sangat Baik)</span>
                      <span>356 Siswa (29.5%)</span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div className="bg-primary-container h-full rounded-full" style={{ width: "29.5%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span>Rentang 75 - 89 (Lulus Kuat)</span>
                      <span>612 Siswa (50.8%)</span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div className="bg-secondary h-full rounded-full" style={{ width: "50.8%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span>Rentang 60 - 74 (Lulus Cukup)</span>
                      <span>180 Siswa (14.9%)</span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div className="bg-tertiary-container h-full rounded-full" style={{ width: "14.9%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span>Rentang &lt; 60 (Mengulang)</span>
                      <span>56 Siswa (4.8%)</span>
                    </div>
                    <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
                      <div className="bg-error h-full rounded-full" style={{ width: "4.8%" }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-panel rounded-2xl p-8 border border-white/5 space-y-4 text-left">
                <h3 className="text-lg font-bold text-on-surface">Analisis Keamanan & Integritas</h3>
                <p className="text-sm text-on-surface-variant">Evaluasi efektivitas proctoring webcam, tab protection lock, dan sanksi sistem.</p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="p-4 bg-surface-container/50 rounded-xl border border-white/5">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Akurasi AI Model</p>
                    <p className="text-2xl font-black text-primary-container mt-1">99.2%</p>
                  </div>
                  <div className="p-4 bg-surface-container/50 rounded-xl border border-white/5">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Rata-rata Alerts / Peserta</p>
                    <p className="text-2xl font-black text-secondary mt-1">0.45</p>
                  </div>
                  <div className="p-4 bg-surface-container/50 rounded-xl border border-white/5">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Deteksi Wajah Ganda</p>
                    <p className="text-2xl font-black text-error mt-1">2 Kasus</p>
                  </div>
                  <div className="p-4 bg-surface-container/50 rounded-xl border border-white/5">
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Diskualifikasi Otomatis</p>
                    <p className="text-2xl font-black text-on-surface mt-1">1 Sesi</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: LIVE PROCTORING STREAM */}
          {activeTab === "proctoring" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-on-surface">Proctoring Camera Grid Feeds</h3>
                <span className="text-xs bg-error/20 text-error border border-error/30 px-3 py-1 rounded-full animate-pulse font-mono font-bold">
                  REC Live Proctoring (6 Streams Active)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {students.map((st) => (
                  <div key={st.id} className="glass-panel p-4 rounded-2xl border border-white/10 hover:border-white/20 transition-all flex flex-col gap-3 group relative overflow-hidden">
                    {/* Simulated webcam screen */}
                    <div className="aspect-video bg-surface-container-lowest rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center">
                      {st.cameraActive ? (
                        <>
                          <div className={`absolute inset-0 bg-cover bg-center ${st.status === "alert" ? "grayscale filter contrast-125" : ""}`} style={{ backgroundImage: `url(${st.avatar})` }} />
                          {/* Live overlay elements */}
                          <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black/60 px-2 py-1 rounded backdrop-blur text-[10px] font-bold text-white uppercase">
                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                            <span>CAM 0{st.id[4] || "1"}</span>
                          </div>
                          <div className="absolute top-2 right-2 flex items-center gap-2 bg-black/60 px-2.5 py-1 rounded backdrop-blur text-[10px] font-bold font-mono tracking-wider">
                            <span>{st.status === "safe" ? "SECURE" : st.status.toUpperCase()}</span>
                          </div>

                          {/* Matrix grid lines */}
                          <div className="absolute inset-0 border border-emerald-500/10 pointer-events-none" />
                          <div className="absolute top-1/2 left-0 right-0 h-px bg-cyan-400/20 pointer-events-none" />
                          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-cyan-400/20 pointer-events-none" />
                        </>
                      ) : (
                        <div className="text-center p-4">
                          <VideoOff className="w-10 h-10 text-on-surface-variant/40 mx-auto mb-2" />
                          <p className="text-xs text-on-surface-variant font-semibold">Webcam Feed Nonaktif / Ditutup</p>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="text-sm font-bold text-on-surface">{st.name}</h4>
                        <p className="text-[10px] font-mono text-on-surface-variant">Ujian: {st.activeExam.substring(0, 15)}...</p>
                      </div>
                      <div className="flex gap-1">
                        <button 
                          onClick={() => handleSendWarning(st.id)}
                          className="px-2.5 py-1 rounded bg-secondary-container/20 text-secondary hover:bg-secondary border border-secondary/35 text-[10px] font-bold transition-all cursor-pointer"
                        >
                          Warning
                        </button>
                        <button 
                          onClick={() => setSelectedStudent(st)}
                          className="px-2.5 py-1 rounded bg-surface-bright text-primary border border-white/5 text-[10px] font-bold transition-all cursor-pointer"
                        >
                          Inspect
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: DATA MANAJEMEN SISWA */}
          {activeTab === "studentManagement" && (
            <div className="space-y-6 text-left animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Excel/CSV Spreadsheets Area */}
                <div className="lg:col-span-7 bg-surface-container/30 backdrop-blur-md rounded-2xl border border-white/5 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2.5 rounded-xl bg-primary-container/20 border border-primary-container/30">
                        <FileSpreadsheet className="w-5 h-5 text-primary-container" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-on-surface">Unggah Spreadsheet / Excel Massal</h3>
                        <p className="text-xs text-on-surface-variant font-medium">Unggah ratusan akun siswa sekaligus tanpa ribet.</p>
                      </div>
                    </div>
                    
                    {/* Dotted drag target zone */}
                    <div 
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`relative mt-6 border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                        dragActive 
                          ? "border-primary bg-primary/5 scale-[0.99] ring-2 ring-primary/20" 
                          : "border-white/10 hover:border-white/20 bg-surface-container/10"
                      }`}
                    >
                      <input 
                        ref={fileInputRef} 
                        type="file" 
                        accept=".csv, .xlsx, .xls"
                        onChange={handleFileSelect}
                        className="hidden" 
                      />
                      
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary-container mb-4 shadow-sm border border-white/5">
                        <Upload className="w-6 h-6" />
                      </div>
                      
                      <p className="text-sm font-bold text-on-surface">Tarik & lepas file sheet Anda di sini</p>
                      <p className="text-xs text-on-surface-variant mt-1.5 font-medium">Mendukung format file .xlsx, .xls, .csv</p>

                      {uploadedFileName && (
                        <div className="mt-4 px-3 py-1.5 rounded-lg bg-surface-bright border border-white/10 flex items-center gap-2">
                          <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                          <span className="text-xs font-mono font-bold text-on-surface">{uploadedFileName}</span>
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between text-xs font-medium text-on-surface-variant bg-surface-container/45 p-3.5 rounded-xl border border-white/5">
                      <span>Gunakan template kami untuk merapikan urutan kolom:</span>
                      <button 
                        onClick={triggerDownloadTemplate}
                        type="button" 
                        className="flex items-center gap-1.5 text-primary-container font-bold hover:underline cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download Template CSV
                      </button>
                    </div>
                  </div>

                  {/* Upload state notification banner */}
                  {isUploading && (
                    <div className="mt-4 p-4 rounded-xl bg-surface-container/50 border border-white/5 space-y-2">
                      <div className="flex justify-between items-center text-xs font-mono">
                        <span className="text-on-surface-variant">Memproses file spreadsheet...</span>
                        <span className="text-primary-container font-bold">{uploadProgress}%</span>
                      </div>
                      <div className="w-full bg-surface-container-highest h-1.5 rounded-full overflow-hidden">
                        <div className="bg-primary-container h-full transition-all duration-350" style={{ width: `${uploadProgress}%` }}></div>
                      </div>
                    </div>
                  )}

                  {!isUploading && uploadStatus === "success" && (
                    <div className="mt-4 p-4 rounded-xl bg-tertiary-container/10 border border-tertiary-container/30 text-tertiary-container flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 shrink-0" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider">Sukses Sinkronisasi Spreadsheet!</p>
                        <p className="text-[11px] opacity-80 mt-0.5 font-medium">Daftar siswa baru berhasil didaftarkan ke draf ujian dan master kredensial login portal.</p>
                      </div>
                    </div>
                  )}

                  {!isUploading && uploadStatus === "error" && (
                    <div className="mt-4 p-4 rounded-xl bg-error-container/10 border border-error/30 text-error flex items-center gap-3">
                      <AlertTriangle className="w-5 h-5 shrink-0" />
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider">Gagal Mengimpor Data</p>
                        <p className="text-[11px] opacity-80 mt-0.5">{uploadErrorMsg}</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Manual Student Addition */}
                <div className="lg:col-span-5 bg-surface-container/30 backdrop-blur-md rounded-2xl border border-white/5 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2.5 rounded-xl bg-secondary/15 border border-secondary/25">
                        <Plus className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-on-surface">Pendaftaran Manual</h3>
                        <p className="text-xs text-on-surface-variant font-medium">Tambah siswa satu per satu ke dalam sistem.</p>
                      </div>
                    </div>

                    <form onSubmit={handleManualStudentSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                          ID Siswa / NISN (Login ID)
                        </label>
                        <input 
                          type="text"
                          required
                          value={manualId}
                          onChange={(e) => setManualId(e.target.value)}
                          className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                          placeholder="Contoh: 10565" 
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                          Nama Siswa Lengkap
                        </label>
                        <input 
                          type="text"
                          required
                          value={manualNama}
                          onChange={(e) => setManualNama(e.target.value)}
                          className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                          placeholder="Contoh: Dewantara Wijaya" 
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                          Kata Sandi Default
                        </label>
                        <input 
                          type="text"
                          required
                          value={manualPassword}
                          onChange={(e) => setManualPassword(e.target.value)}
                          className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                          placeholder="Contoh: passsiswa123" 
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                          Sertifikasi Ujian Default
                        </label>
                        <select 
                          value={manualUjian}
                          onChange={(e) => setManualUjian(e.target.value)}
                          className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-xs focus:outline-none focus:border-primary"
                        >
                          <option value="Ujian Sertifikasi Cloud Architect">Ujian Sertifikasi Cloud Architect</option>
                          <option value="Ujian Akhir Fundamental Web">Ujian Akhir Fundamental Web (Draft)</option>
                        </select>
                      </div>

                      <button 
                        type="submit"
                        className="w-full py-3.5 rounded-xl bg-secondary text-on-secondary font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
                      >
                        <Plus className="w-4 h-4 stroke-[2.5]" />
                        Daftarkan Siswa Baru
                      </button>
                    </form>
                  </div>
                </div>

              </div>

              {/* Connected student list view */}
              <div className="bg-surface-container/30 backdrop-blur-md rounded-2xl border border-white/5 p-6">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-on-surface">Data Kredensial Siswa Terdaftar</h3>
                    <p className="text-xs text-on-surface-variant mt-1.5 font-medium">
                      Berikut list akun siswa terdaftar dalam sistem yang dapat digunakan siswa untuk masuk portal ujian.
                    </p>
                  </div>

                  {/* Filtering search bar */}
                  <div className="relative w-full md:w-80">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant/40" />
                    <input 
                      type="text"
                      placeholder="Cari ID atau Nama Siswa..."
                      value={studentSearch}
                      onChange={(e) => setStudentSearch(e.target.value)}
                      className="w-full bg-surface-container/60 border border-white/10 rounded-xl py-2 px-10 text-xs focus:outline-none focus:border-primary text-on-surface"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-on-surface-variant uppercase text-[10px] font-bold tracking-wider">
                        <th className="py-3 px-4">Nama Lengkap</th>
                        <th className="py-3 px-4">ID Siswa / NISN</th>
                        <th className="py-3 px-4">Sandi Login</th>
                        <th className="py-3 px-4">Default Exam</th>
                        <th className="py-3 px-4">Status Sesi</th>
                        <th className="py-3 px-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {accounts.filter(acc => acc.role === "student").filter(acc => {
                        if (!studentSearch) return true;
                        return acc.username.toLowerCase().includes(studentSearch.toLowerCase()) || 
                               acc.name.toLowerCase().includes(studentSearch.toLowerCase());
                      }).map((acc) => {
                        const matchingSession = students.find(s => s.id === acc.username);
                        return (
                          <tr key={acc.username} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                            <td className="py-3 px-4 font-semibold text-on-surface flex items-center gap-3">
                              <img 
                                alt={acc.name} 
                                className="w-7 h-7 rounded-full shadow-sm border border-white/5" 
                                src={matchingSession?.avatar || getRandomAvatar(acc.username)} 
                              />
                              <span>{acc.name}</span>
                            </td>
                            <td className="py-3 px-4 font-mono text-xs">{acc.username}</td>
                            <td className="py-3 px-4 font-mono text-xs text-on-surface-variant">{acc.password}</td>
                            <td className="py-3 px-4 text-xs text-on-surface-variant">{matchingSession?.activeExam || "Ujian Sertifikasi Cloud Architect"}</td>
                            <td className="py-3 px-4">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider ${
                                matchingSession ? "bg-tertiary-container/20 text-tertiary-container" : "bg-neutral-500/10 text-neutral-400"
                              }`}>
                                {matchingSession ? "Sesi Aktif" : "Belum Mulai"}
                              </span>
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button 
                                onClick={() => handleDeleteAccount(acc.username)}
                                className="p-1 px-3 py-1.5 rounded bg-error/15 text-error border border-error/25 hover:bg-error/35 text-[10px] font-bold transition-all cursor-pointer inline-flex items-center gap-1.5"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                Hapus Akun
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS & ACCOUNT CONFIGURATOR */}
          {activeTab === "settings" && (
            <div className="space-y-6 text-left animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Security Configuration */}
                <div className="lg:col-span-5 bg-surface-container/30 backdrop-blur-md rounded-2xl border border-white/5 p-6 hover:border-white/10 transition-all flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-on-surface flex items-center gap-2 border-b border-white/5 pb-3 mb-4">
                      <Settings className="w-5 h-5 text-secondary" />
                      <span>Integritas Keamanan</span>
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                          Maksimum Toleransi Pelanggaran (Peringatan)
                        </label>
                        <select className="w-full bg-surface-container border border-outline-variant rounded-xl py-3 px-4 text-on-surface text-sm focus:outline-none focus:border-primary-container">
                          <option value="3">3 Peringatan (Kunci Sesi Otomatis) - Rekomendasi</option>
                          <option value="2">2 Peringatan (Ketat)</option>
                          <option value="5">5 Peringatan (Longgar)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-2">
                          Metode Proctoring Aktif
                        </label>
                        <div className="space-y-2 pt-2">
                          <label className="flex items-center gap-2.5 text-sm text-on-surface-variant font-medium">
                            <input type="checkbox" defaultChecked className="rounded border-outline bg-surface-container text-primary-container focus:ring-primary-container" />
                            <span>Deteksi Hilang Fokus (Tab switching protection)</span>
                          </label>
                          <label className="flex items-center gap-2.5 text-sm text-on-surface-variant font-medium">
                            <input type="checkbox" defaultChecked className="rounded border-outline bg-surface-container text-primary-container focus:ring-primary-container" />
                            <span>Perekaman Kamera Pengawas Peserta</span>
                          </label>
                          <label className="flex items-center gap-2.5 text-sm text-on-surface-variant font-medium">
                            <input type="checkbox" defaultChecked className="rounded border-outline bg-surface-container text-primary-container focus:ring-primary-container" />
                            <span>AI Anti-Wajah Ganda & Deteksi Kecurangan</span>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button className="px-5 py-3 rounded-xl bg-secondary hover:brightness-110 text-on-secondary font-bold text-xs uppercase tracking-wider transition-all cursor-pointer">
                      Simpan Konfigurasi
                    </button>
                  </div>
                </div>

                {/* Login Credentials and Role Managers Portal Account */}
                <div className="lg:col-span-7 bg-surface-container/30 backdrop-blur-md rounded-2xl border border-white/5 p-6 hover:border-white/10 transition-all">
                  <h3 className="text-lg font-bold text-on-surface flex items-center justify-between border-b border-white/5 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <Key className="w-5 h-5 text-primary-container" />
                      <span>Manajemen Akun Login Petugas / Admin</span>
                    </div>
                    {settingsStatusMsg && (
                      <span className="text-xs bg-primary-container/10 border border-primary-container/30 px-3 py-1 rounded text-primary-container animate-pulse font-medium">
                        {settingsStatusMsg}
                      </span>
                    )}
                  </h3>

                  {/* Inline account registration */}
                  <form onSubmit={handleAddNewAccount} className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white/3 p-4 rounded-xl border border-white/5 mb-6 text-left">
                    <div className="sm:col-span-1">
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">ID Pengguna</label>
                      <input 
                        type="text" 
                        required
                        value={newAccId}
                        onChange={(e) => setNewAccId(e.target.value)}
                        placeholder="ID / Nip" 
                        className="w-full bg-surface-container rounded-lg p-2 text-xs border border-white/5 text-on-surface" 
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Nama Lengkap</label>
                      <input 
                        type="text" 
                        required
                        value={newAccName}
                        onChange={(e) => setNewAccName(e.target.value)}
                        placeholder="Nama Lengkap" 
                        className="w-full bg-surface-container rounded-lg p-2 text-xs border border-white/5 text-on-surface" 
                      />
                    </div>
                    <div className="sm:col-span-1">
                      <label className="block text-[9px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Kata Sandi</label>
                      <input 
                        type="text" 
                        required
                        value={newAccPassword}
                        onChange={(e) => setNewAccPassword(e.target.value)}
                        placeholder="Sandi Rahasia" 
                        className="w-full bg-surface-container rounded-lg p-2 text-xs border border-white/5 text-on-surface" 
                      />
                    </div>
                    <div className="sm:col-span-1 flex flex-col justify-end">
                      <button 
                        type="submit"
                        className="py-2.5 bg-primary-container text-on-primary-container rounded-lg font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer"
                      >
                        Tambah Akun
                      </button>
                    </div>
                  </form>

                  {/* Table view of administrative users */}
                  <div className="overflow-x-auto max-h-[220px] overflow-y-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-white/5 text-on-surface-variant font-bold uppercase tracking-wide">
                          <th className="py-2 px-2">Nama</th>
                          <th className="py-2 px-2">ID Login</th>
                          <th className="py-2 px-2">Sandi</th>
                          <th className="py-2 px-2">Akses Portal</th>
                          <th className="py-2 px-2 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {accounts.filter(acc => acc.role === "admin" || acc.role === "student").map((acc) => (
                          <tr key={acc.username} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                            <td className="py-2 px-2 font-semibold text-on-surface">{acc.name}</td>
                            <td className="py-2 px-2 font-mono">{acc.username}</td>
                            <td className="py-2 px-2 font-mono text-on-surface-variant">{acc.password}</td>
                            <td className="py-2 px-2">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                acc.role === "admin" ? "bg-primary-container/10 text-primary-container" : "bg-neutral-500/10 text-neutral-400"
                              }`}>
                                {acc.role === "admin" ? "Admin / Guru" : "Siswa"}
                              </span>
                            </td>
                            <td className="py-2 px-2 text-right">
                              {acc.username !== "10199" ? (
                                <button 
                                  onClick={() => handleDeleteAccount(acc.username)}
                                  className="text-[10px] text-error hover:underline cursor-pointer"
                                >
                                  Hapus
                                </button>
                              ) : (
                                <span className="text-[10px] text-on-surface-variant italic">Default</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                </div>

              </div>
            </div>
          )}

        </div>
      </main>

      {/* INSPESPECT POP-UP DIALOG (Student Detailed Stream Info) */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/85 backdrop-blur-md transition-all">
          <div className="glass-panel rounded-2xl w-full max-w-lg overflow-hidden border border-white/10 shadow-2xl animate-fade-in-up">
            
            {/* Header */}
            <div className="p-6 bg-surface-container border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <img alt={selectedStudent.name} className="w-10 h-10 rounded-full" src={selectedStudent.avatar} />
                <div>
                  <h4 className="text-base font-bold text-on-surface">{selectedStudent.name}</h4>
                  <p className="text-xs font-mono text-on-surface-variant">NISN: {selectedStudent.id}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedStudent(null)}
                className="p-1 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Live inspecting video */}
            <div className="p-6 space-y-6">
              <div className="aspect-video bg-black/80 rounded-xl relative overflow-hidden ring-2 ring-primary-container/20 flex items-center justify-center">
                {selectedStudent.cameraActive ? (
                  <>
                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${selectedStudent.avatar})` }} />
                    <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/40 pointer-events-none" />
                    
                    {/* Floating matrix HUD box */}
                    <div className="absolute inset-x-4 bottom-4 glass-panel-heavy rounded-lg p-2.5 text-left border border-white/10 font-mono text-[10px] text-primary space-y-1">
                      <p className="text-on-surface-variant font-bold uppercase tracking-wider mb-1 text-[8px]">Logs Sistem Audit</p>
                      <p>09:15:20 [Secure] Session active OK</p>
                      {selectedStudent.status !== "safe" && (
                        <p className="text-error font-semibold">09:16:12 [Suspect] {selectedStudent.violationReason}</p>
                      )}
                    </div>

                    <div className="absolute top-3 left-3 bg-red-600 px-2 py-0.5 rounded text-[8px] font-bold text-white uppercase tracking-wider animate-pulse-fast animate-pulse">
                      Live Proctoring Stream
                    </div>
                  </>
                ) : (
                  <div className="text-center p-4">
                    <VideoOff className="w-12 h-12 text-on-surface-variant/30 mx-auto" />
                    <p className="text-sm text-on-surface-variant font-medium mt-2">Kamera dimatikan oleh sistem / peserta</p>
                  </div>
                )}
              </div>

              {/* Integrity summary */}
              <div className="text-left space-y-3">
                <h5 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Laporan Status Pelanggaran</h5>
                <div className="p-4 bg-surface-container/60 rounded-xl border border-white/5 space-y-1.5">
                  <p className="text-sm">
                    Status Ujian:&nbsp;
                    <span className={`font-bold font-mono ${
                      selectedStudent.status === "safe" 
                        ? "text-tertiary-container" 
                        : selectedStudent.status === "warning" ? "text-secondary" : "text-error font-black"
                    }`}>
                      {selectedStudent.status.toUpperCase()}
                    </span>
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Keterangan Audit: {selectedStudent.violationReason || "Tidak ada catatan pelanggaran terdeteksi."}
                  </p>
                </div>
              </div>

              {/* Action grid */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => handleSendWarning(selectedStudent.id)}
                  className="py-3 bg-secondary-container/20 text-secondary border border-secondary/35 hover:bg-secondary hover:text-on-secondary font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  Beri Peringatan
                </button>
                <button
                  onClick={() => handleTerminateSession(selectedStudent.id)}
                  className="py-3 bg-error/20 text-error border border-error/35 hover:bg-error hover:text-on-error font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer"
                >
                  Hentikan Sesi Ujian
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* NEW EXAM MODAL / ADD QUESTION POP-UP */}
      {isNewExamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/85 backdrop-blur-md transition-all">
          <form 
            onSubmit={handleAddQuestionSubmit}
            className="glass-panel-heavy rounded-2xl w-full max-w-lg border border-white/10 shadow-2xl p-6 text-left space-y-5 animate-fade-in-up"
          >
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h4 className="text-lg font-bold text-primary">Tambah Soal Ujian</h4>
              <button 
                type="button"
                onClick={() => setIsNewExamModalOpen(false)}
                className="p-1 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Mata Pelajaran (Kategori)
                </label>
                <select 
                  value={selectedMapelForAdd}
                  onChange={(e) => setSelectedMapelForAdd(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl py-2 px-3 text-xs text-on-surface focus:outline-none focus:border-primary"
                >
                  {SUBJECTS.map((subj, sIdx) => (
                    <option key={sIdx} value={subj}>{subj}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Teks Pertanyaan Evaluasi
                </label>
                <textarea
                  value={newQuestionText}
                  onChange={(e) => setNewQuestionText(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-on-surface text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  placeholder="Contoh: Manakah komponen AWS..."
                  rows={3}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Pilihan A</label>
                  <input 
                    type="text" 
                    value={newOptA} 
                    onChange={(e) => setNewOptA(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant p-2 rounded-lg text-xs" 
                    placeholder="Contoh: Amazon EC2" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Pilihan B</label>
                  <input 
                    type="text" 
                    value={newOptB} 
                    onChange={(e) => setNewOptB(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant p-2 rounded-lg text-xs" 
                    placeholder="Contoh: AWS Lambda" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Pilihan C</label>
                  <input 
                    type="text" 
                    value={newOptC} 
                    onChange={(e) => setNewOptC(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant p-2 rounded-lg text-xs" 
                    placeholder="Contoh: Amazon Elastic Container" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Pilihan D</label>
                  <input 
                    type="text" 
                    value={newOptD} 
                    onChange={(e) => setNewOptD(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant p-2 rounded-lg text-xs" 
                    placeholder="Contoh: Amazon DynamoDB" 
                    required 
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Kunci Jawaban yang Benar
                </label>
                <select 
                  value={newCorrectAnswer}
                  onChange={(e) => setNewCorrectAnswer(Number(e.target.value))}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl py-2 px-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                >
                  <option value={0}>Pilihan A</option>
                  <option value={1}>Pilihan B</option>
                  <option value={2}>Pilihan C</option>
                  <option value={3}>Pilihan D</option>
                </select>
              </div>

            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsNewExamModalOpen(false)}
                className="px-4 py-2 bg-surface-bright text-on-surface rounded-xl hover:bg-white/5 font-bold text-xs uppercase"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-primary-container text-on-primary-container font-bold text-xs uppercase tracking-wider rounded-xl hover:brightness-110"
              >
                Simpan ke Bank Soal
              </button>
            </div>
          </form>
        </div>
      )}

      {/* WORD IMPORT POP-UP MODAL */}
      {importingMapel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/85 backdrop-blur-md transition-all text-left">
          <div className="glass-panel-heavy rounded-2xl w-full max-w-md border border-white/10 shadow-2xl p-6 space-y-5 animate-fade-in-up">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h4 className="text-base font-bold text-emerald-400 flex items-center gap-2">
                <Upload className="w-5 h-5 text-emerald-500" />
                <span>Impor Soal Word (.docx)</span>
              </h4>
              <button 
                type="button"
                onClick={() => setImportingMapel(null)}
                className="p-1 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="text-xs text-on-surface-variant leading-relaxed">
                Mata Pelajaran Target: <strong className="text-on-surface block mt-1">{importingMapel}</strong>
              </div>

              {/* Upload interface */}
              {importStep === "idle" ? (
                <div 
                  onClick={() => triggerImportFromWord(importingMapel)}
                  className="py-12 border-2 border-dashed border-white/10 hover:border-emerald-500/50 rounded-2xl bg-white/2 hover:bg-emerald-500/5 text-center cursor-pointer transition-all space-y-3"
                >
                  <Upload className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
                  <div>
                    <p className="text-xs font-bold text-on-surface">Pilih file Microsoft Word (.docx)</p>
                    <p className="text-[10px] text-on-surface-variant mt-1 font-medium">Seret & taruh file di sini atau klik untuk mencari dokumen</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 p-4 rounded-xl bg-surface-container/50 border border-white/5">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <span className="text-on-surface font-semibold">
                      {importStep === "reading" && "Membaca file Microsoft Word (.docx)..."}
                      {importStep === "analyzing" && "Menganalisis tata letak & gambar..."}
                      {importStep === "extracting" && "Mengekstrak list pertanyaan & pilihan..."}
                      {importStep === "success" && "Selesai mengimpor soal!"}
                    </span>
                    <span className="text-emerald-400 font-bold">{importProgress}%</span>
                  </div>

                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full transition-all duration-300" 
                      style={{ width: `${importProgress}%` }}
                    />
                  </div>

                  <p className="text-[10px] text-on-surface-variant italic leading-normal">
                    {importStep !== "success" 
                      ? "Harap jangan menutup pop-up ini selama proses impor kecerdasan buatan sedang berlangsung..."
                      : `Sukses! Berhasil membaca file ${importingFileName} dan mendaftarkan 5 butir soal baru ke sistem.`
                    }
                  </p>
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setImportingMapel(null)}
                className="px-4 py-2 bg-surface-bright text-on-surface rounded-xl hover:bg-white/5 font-bold text-xs uppercase"
              >
                {importStep === "success" ? "Tutup" : "Batal"}
              </button>
              {importStep === "idle" && (
                <button
                  type="button"
                  onClick={() => triggerImportFromWord(importingMapel)}
                  className="px-5 py-2.5 bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-emerald-500"
                >
                  Mulai Simulasi Impor
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* EDIT QUESTION POP-UP MODAL */}
      {editingQuestion && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/85 backdrop-blur-md transition-all text-left">
          <form 
            onSubmit={handleEditQuestionSubmit}
            className="glass-panel-heavy rounded-2xl w-full max-w-lg border border-white/10 shadow-2xl p-6 space-y-5 animate-fade-in-up"
          >
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h4 className="text-lg font-bold text-primary flex items-center gap-2">
                <Edit2 className="w-5 h-5 text-primary" />
                <span>Ubah Detail Soal {editingQuestion.id}</span>
              </h4>
              <button 
                type="button"
                onClick={() => setEditingQuestion(null)}
                className="p-1 rounded-full hover:bg-white/5 text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Mata Pelajaran (Kategori)
                </label>
                <select 
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl py-2 px-3 text-xs text-on-surface focus:outline-none focus:border-primary"
                >
                  {SUBJECTS.map((subj, sIdx) => (
                    <option key={sIdx} value={subj}>{subj}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Teks Pertanyaan
                </label>
                <textarea
                  value={editQuestionText}
                  onChange={(e) => setEditQuestionText(e.target.value)}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl p-3 text-on-surface text-sm focus:outline-none focus:border-primary"
                  rows={3}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Pilihan A</label>
                  <input 
                    type="text" 
                    value={editOptA} 
                    onChange={(e) => setEditOptA(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant p-2 rounded-lg text-xs" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Pilihan B</label>
                  <input 
                    type="text" 
                    value={editOptB} 
                    onChange={(e) => setEditOptB(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant p-2 rounded-lg text-xs" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Pilihan C</label>
                  <input 
                    type="text" 
                    value={editOptC} 
                    onChange={(e) => setEditOptC(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant p-2 rounded-lg text-xs" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">Pilihan D</label>
                  <input 
                    type="text" 
                    value={editOptD} 
                    onChange={(e) => setEditOptD(e.target.value)}
                    className="w-full bg-surface-container border border-outline-variant p-2 rounded-lg text-xs" 
                    required 
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Kunci Jawaban yang Benar
                </label>
                <select 
                  value={editCorrectAnswer}
                  onChange={(e) => setEditCorrectAnswer(Number(e.target.value))}
                  className="w-full bg-surface-container border border-outline-variant rounded-xl py-2 px-3 text-sm focus:outline-none focus:border-primary text-on-surface"
                >
                  <option value={0}>Pilihan A</option>
                  <option value={1}>Pilihan B</option>
                  <option value={2}>Pilihan C</option>
                  <option value={3}>Pilihan D</option>
                </select>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingQuestion(null)}
                className="px-4 py-2 bg-surface-bright text-on-surface rounded-xl hover:bg-white/5 font-bold text-xs uppercase"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-primary-container text-on-primary-container font-bold text-xs uppercase tracking-wider rounded-xl hover:brightness-110"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
