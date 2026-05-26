import { Exam, StudentSession, Question } from "../types";

// Base questions for Cloud Architect
const baseQuestions: Omit<Question, "id">[] = [
  {
    text: "Sebuah perusahaan e-commerce mengalami lonjakan lalu lintas yang tidak terduga setiap kali mereka mengadakan flash sale. Mereka menggunakan arsitektur monolitik yang di-host di server on-premise. Anda ditugaskan untuk merancang solusi cloud-native yang dapat menangani lonjakan ini secara otomatis tanpa intervensi manual, sekaligus mengoptimalkan biaya saat lalu lintas rendah. Komponen AWS manakah yang paling tepat dikombinasikan untuk mencapai tujuan ini?",
    options: [
      "A. Amazon EC2 dengan Auto Scaling dan Application Load Balancer.",
      "B. AWS Lambda dikombinasikan dengan Amazon API Gateway dan DynamoDB.",
      "C. Amazon ECS menggunakan jenis peluncuran Fargate dengan Network Load Balancer.",
      "D. Amazon S3 untuk hosting statis dan Amazon RDS untuk database transaksional."
    ],
    correctAnswer: 1, // B
    points: 5
  },
  {
    text: "Anda sedang mendesain sistem penyimpanan yang sangat tahan lama untuk file log arsip yang jarang diakses, namun harus tetap bisa diambil dalam waktu 12 jam jika diperlukan untuk audit kepatuhan. Biaya penyimpanan harus dijaga serendah mungkin. Layanan penyimpanan AWS manakah yang paling memenuhi kebutuhan ini?",
    options: [
      "A. Amazon S3 Standard-Infrequent Access (S3 Standard-IA).",
      "B. Amazon S3 Glacier Flexible Retrieval.",
      "C. Amazon S3 One Zone-Infrequent Access (S3 One Zone-IA).",
      "D. Amazon S3 Glacier Deep Archive."
    ],
    correctAnswer: 3, // D (Glacier Deep Archive is the lowest cost and meets the retrieval speed since standard or flexible handles standard hours, but Deep Archive takes under 12 hours)
    points: 5
  },
  {
    text: "Tim pengembangan Anda ingin menyebarkan aplikasi berbasis kontainer ke AWS tanpa harus mengelola infrastruktur server yang mendasarinya secara langsung. Aplikasi ini memiliki pola lalu lintas yang konsisten dan membutuhkan konektivitas jaringan yang sangat cepat. Pendekatan mana yang harus direkomendasikan?",
    options: [
      "A. Menyebarkan kontainer pada Amazon EC2 instance secara manual menggunakan Docker.",
      "B. Menggunakan Amazon Elastic Container Service (ECS) dengan tipe peluncuran AWS Fargate.",
      "C. Membuat kluster Kubernetes penuh di Amazon EKS dengan EC2 worker nodes managed group.",
      "D. Menggunakan AWS Elastic Beanstalk Multicontainer Docker Environment."
    ],
    correctAnswer: 1, // B
    points: 5
  },
  {
    text: "Sebuah perusahaan global ingin mendistribusikan konten statis dan dinamis mereka ke pengguna di seluruh dunia dengan latensi terendah. Konten tersebut sering diperbarui. Layanan AWS apa yang paling tepat untuk mendistribusikan konten ini secara efisien?",
    options: [
      "A. Amazon Route 53 Geoproximity Routing.",
      "B. Amazon Elastic Load Balancing (ALB).",
      "C. Amazon CloudFront CDN.",
      "D. AWS Global Accelerator dengan Anycast IP."
    ],
    correctAnswer: 2, // C
    points: 5
  },
  {
    text: "Bagaimana cara terbaik untuk mengamankan database Amazon RDS PostgreSQL yang berjalan di VPC sehingga hanya dapat diakses oleh server aplikasi web front-end yang juga berada di VPC yang sama?",
    options: [
      "A. Mengubah akses RDS PostgreSQL menjadi Publicly Accessible dan mengkonfigurasi IP restriction.",
      "B. Menempatkan RDS di subnet private, dan mengatur Security Group RDS agar mengizinkan inbound traffic pada port 5432 hanya dari Security Group server aplikasi.",
      "C. Mengaktifkan enkripsi AWS KMS secara penuh pada RDS instance.",
      "D. Membuat sambungan VPC Peering eksklusif ke RDS subnet dengan routing table tertutup."
    ],
    correctAnswer: 1, // B
    points: 5
  },
  {
    text: "Sebuah aplikasi memproses data streaming berkecepatan tinggi yang dikirim dari ratusan perangkat IoT. Aplikasi harus melakukan analisis real-time dan menyimpan hasilnya ke database NoSQL. Layanan streaming dan database manakah yang paling ideal di AWS?",
    options: [
      "A. Amazon SQS dan Amazon Redshift.",
      "B. Amazon Kinesis Data Streams dan Amazon DynamoDB.",
      "C. AWS Step Functions dan Amazon DocumentDB.",
      "D. Amazon Managed Streaming for Apache Kafka (MSK) dan Amazon RDS MySQL."
    ],
    correctAnswer: 1, // B
    points: 5
  },
  {
    text: "Perusahaan Anda perlu menyinkronkan data sebesar 150 TB secara offline dari pusat data pusat on-premise ke Amazon S3 karena bandwidth internet terbatas. Solusi migrasi fisik AWS manakah yang harus digunakan?",
    options: [
      "A. AWS Storage Gateway File Gateway.",
      "B. AWS Snowcone.",
      "C. AWS Snowball Edge Storage Optimized.",
      "D. AWS Outposts."
    ],
    correctAnswer: 2, // C
    points: 5
  },
  {
    text: "Bagaimana strategi merancang arsitektur Multi-Region di AWS agar tangguh terhadap kegagalan total satu Wilayah (Region Recovery) dengan recovery time objective (RTO) kurang dari 1 menit?",
    options: [
      "A. Menggunakan backup harian di AWS Backup lalu memulihkannya ke Wilayah sekunder ketika wilayah utama mati.",
      "B. Menggunakan Active-Active multi-region deployment dengan routing DNS failover Amazon Route 53 dan sinkronisasi database mutakhir seperti DynamoDB Global Tables.",
      "C. Mengimplementasikan arsitektur cold standby Pilot Light di Region cadangan.",
      "D. Membuat AWS Lambda otomatis untuk meluncurkan arsitektur CloudFormation ketika alarm kegagalan utama berbunyi."
    ],
    correctAnswer: 1, // B
    points: 5
  },
  {
    text: "Sebuah sistem mikroservis di AWS mengalami masalah hilangnya pesan pembayaran transaksi jika terjadi lonjakan antrean yang tiba-tiba. Komponen arsitektur decoupling mana yang harus dipasang untuk menstabilkan aliran pesan?",
    options: [
      "A. AWS Lambda dengan API Gateway throttling.",
      "B. Antrean Amazon SQS FIFO (First-In-First-Out) dengan mekanisme dead-letter queue (DLQ).",
      "C. Amazon EventBridge Event Bus dengan filter aturan khusus.",
      "D. AWS Transit Gateway dengan pengaturan bandwidth dinamis."
    ],
    correctAnswer: 1, // B
    points: 5
  },
  {
    text: "Sistem log audit hukum mengharuskan semua bukti transaksi disimpan dalam format S3 yang tidak dapat didelete atau ditulis ulang bahkan oleh akun root sekalipun untuk mematuhi peraturan SEC Rule 17a-4. Fitur penguncian S3 manakah yang wajib diaktifkan?",
    options: [
      "A. S3 Bucket Versioning saja.",
      "B. S3 Object Lock dalam mode Compliance.",
      "C. S3 Object Lock dalam mode Governance.",
      "D. AWS IAM Policy Deny DeleteObject."
    ],
    correctAnswer: 1, // B
    points: 5
  }
];

// Replicate or generate up to 50 questions
const questions: Question[] = [];
// Initial questions
baseQuestions.forEach((q, idx) => {
  questions.push({
    id: idx + 1,
    ...q
  });
});

// Generate remaining questions to reach exactly 50 questions
const remainingTopics = [
  "Elastic Load Balancing (ELB)",
  "Amazon Aurora Serverless",
  "AWS IAM Role and Policies",
  "AWS Organizations & SCP",
  "AWS KMS (Key Management Service)",
  "Amazon CloudWatch Logs",
  "AWS Transit Gateway Routing",
  "AWS Direct Connect",
  "Amazon ECS Task Definitions",
  "AWS Systems Manager Parameter Store",
  "Amazon EC2 Spot Instances Cost Optimization",
  "AWS WAF (Web Application Firewall) Rules",
  "AWS CloudTrail Log Integrity Validation",
  "Amazon Aurora Global Databases",
  "AWS Shield Advanced DDoS Protection",
  "AWS Step Functions State Machines",
  "Amazon OpenSearch Service Analytics",
  "AWS Elasticache Redis Cluster Replication",
  "AWS Backup cross-region copy",
  "Amazon S3 Transfer Acceleration",
  "AWS CloudFormation Nesting",
  "AWS Resource Access Manager (RAM)",
  "Amazon Route 53 Latency Routing",
  "Amazon Cognito User Pools Authentication",
  "AWS Lambda Destination triggers",
  "AWS Secrets Manager rotation scheduling",
  "Amazon EFS (Elastic File System) provisioned throughput",
  "AWS Cost Explorer & Budgets setting Alerts",
  "Amazon Redshift Spectrum external tables querrying",
  "AWS Directory Service AD Connector syncing",
  "Amazon Keyspaces Apache Cassandra management",
  "AWS Glue ETL Jobs data catalog crawler",
  "Amazon Athena SQL querying directly on Athena S3",
  "AWS Site-to-Site VPN IPSec tunneling protocol",
  "AWS Outposts deployment architecture",
  "Amazon S3 Intelligent-Tiering automatic tier shifts",
  "AWS X-Ray trace and request monitoring",
  "AWS AppSync GraphQL serverless API endpoint",
  "AWS App Mesh service mesh traffic controls",
  "Amazon FSx for Lustre storage acceleration"
];

remainingTopics.forEach((topic, idx) => {
  const qId = idx + 11;
  questions.push({
    id: qId,
    text: `Dalam konteks arsitektur cloud tingkat tinggi, bagaimana strategi terbaik untuk menerapkan dan mengoptimalkan ${topic} untuk memastikan ketersediaan tinggi (High Availability), skalabilitas otomatis, serta meminimalisir biaya operasional secara presisi tingkat tinggi?`,
    options: [
      `A. Menerapkan konfigutasi default ${topic} di satu Availability Zone untuk memotong pengeluaran amortisasi.`,
      `B. Menggunakan strategi multi-AZ multi-tier yang sangat tangguh terhadap bencana, terelevasi dalam skema tata pamong VPC sesuai praktik terbaik AWS Well-Architected Framework.`,
      `C. Memigrasikan semua komponen terkait langsung menuju arsitektur on-premises hibrida menggunakan AWS Outposts.`,
      `D. Mengandalkan manual reboot instance via script terjadwal setiap kali penggunaan memori melebihi batas 85%.`
    ],
    correctAnswer: 1, // B is the best setup
    points: 5
  });
});

// Create cloud architect exam
export const mockExam: Exam = {
  id: "cloud-architect-cert",
  title: "Ujian Sertifikasi Cloud Architect",
  subject: "Teknologi Cloud / AWS",
  durationMinutes: 45,
  totalQuestions: 50,
  questions: questions
};

// Mock student sessions for dashboard
export const initialStudentSessions: StudentSession[] = [
  {
    id: "10492",
    name: "Budi Santoso",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCFF-Ah98M8E3O2pLzcqrrG-QX9UdYzvhn5Vzjt3fFRi2yvLaXXKYBHFy7W3kglH79o2ojZwH8kveuMBYIWRuM1i2TGCrKYzp0dzvj-j7FSa8WN0plv8KkscA6D26R5nvUKxjeQ34b3u_CewndnObJDa3uHtn1f2s4Gx3kqIDe7bgQw3LxPVSchHA03d0IU6XDfjYCzt_rg2zAYQk38cxywKgk2KbJ67k3ncyISzbF-b3bcGglRUYru1-aAO-xRdthPkD99zQyWdIo",
    status: "safe",
    activeExam: "Ujian Sertifikasi Cloud Architect",
    cameraActive: true
  },
  {
    id: "10493",
    name: "Siti Aminah",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAUAjpOWA1KiIryvGnstthGjsyJHic2gMJphYjKXy4qYoP-k_c4Q5ACpOi7KRhtWupl15GXBQ8Nc3ilfWnDbHNTnCbwFGgOUWhRDkhpmc-lru7k5nbIp7tm-ko6YpDYLfUtF5pV6RTAnTEi9Z1IUVAcpyeFdur__ld8r6r7kA1Syeg8O4Bqn0z0asvmjnbk2_pUFPWcW2rUbW9uRjkuTzGKfUMrTcNceTF37kBvKLBEXLXWSgBRcUfPXM4h6JGNt7bIwTj4Ivprens",
    status: "warning",
    violationReason: "Peringatan: Fokus hilang",
    activeExam: "Ujian Sertifikasi Cloud Architect",
    cameraActive: false
  },
  {
    id: "10494",
    name: "Agus Pratama",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDkU92gO06enNpd-bDkjKiB7M94iESvMMREwWsDwpL4-DUIw5YcHNbMl-73eT_XJLJKLnMYiQ8jbLAhyhIruBVcpWIhR44tJ41LPRnAZs_Y0XVlTqj8G8SuuK4Y-DVOSuvWGrUMge_y3VPrJjtnHF7tYqpkYbb7PryfO9D19GN7EG0e8_89yKcs6OtspqRwsSyV0znQe2O50b2tbRiE-UgNcfo68Z2BlyCpuRM4-ArMpiv2TYb5w-ytzyeD5DPT4ihctSl8Op19Jtg",
    status: "alert",
    violationReason: "Deteksi: Wajah ganda",
    activeExam: "Ujian Sertifikasi Cloud Architect",
    cameraActive: true
  },
  {
    id: "10495",
    name: "Dewi Kusuma",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1TGhpGVMiJJAuzQ0JSDozuy_JcAfB_Snyo7xGg2R_jgfHyjVeJxF95SWeCX6I5hpFn1P-ViZpzcxlIMbza-_zZNvjcP_LLVOj5K5yC9cWWCjUTHvr6NqS3oy5wR2b1XappFKDINfZWIwjRGPuWxCZilJJad4YWXzfaR1n2mqPkd8rI5gIgQ5sgEDMxmHRRBiiugMlLS3zloQIdt3f4Qle5BSqaHKqFlsS7OQ6UTG2WDYwEvNA-MXpP4R5fTwm2SWCuFKTKksFNW0",
    status: "safe",
    activeExam: "Ujian Sertifikasi Cloud Architect",
    cameraActive: true
  },
  {
    id: "10496",
    name: "Irvan Hakim",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    status: "safe",
    activeExam: "Ujian Sertifikasi Cloud Architect",
    cameraActive: true
  },
  {
    id: "10497",
    name: "Fanya Aliska",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    status: "warning",
    violationReason: "Peringatan: Berbicara terdeteksi",
    activeExam: "Ujian Sertifikasi Cloud Architect",
    cameraActive: true
  }
];

export const hourlyChartData = [
  { time: "08:00", value: 15, current: "15 Soal/mnt" },
  { time: "08:30", value: 25, current: "25 Soal/mnt" },
  { time: "09:00", value: 45, current: "Puncak: 45 Soal/mnt" },
  { time: "09:30", value: 30, current: "30 Soal/mnt" },
  { time: "10:00", value: 38, current: "38 Soal/mnt" }
];
