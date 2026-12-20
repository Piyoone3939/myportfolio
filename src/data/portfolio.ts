export interface Profile {
  name: string;
  role: string;
  location: string;
  introduction: string;
  contact: {
    email: string;
    github: string;
    twitter: string;
  };
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  repoUrl: string;
  demoUrl: string;
  thumbnail: string;
  story?: string;  // English translation / detailed story
  period?: string; // Development period
  award?: string;  // Award achievement
}


export const profile: Profile = {
  name: "PIYOONE",
  role: "Student Engineer",
  location: "Aichi, JP",
  introduction: "情報工学を専攻する学生エンジニア。Web開発とUI/UXデザインに情熱を注いでいます。美しく、効率的で、保守性の高いコードを書くことを大切にしています。",
  contact: {
    email: "piyoone.support@gmail.com",
    github: "https://github.com/Piyoone3939",
    twitter: "https://x.com/piyoone3939",
  },
};

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    items: ["TypeScript","Next.js","React","Three.js","Tailwind CSS","Vite"],
  },
  {
    category: "Backend",
    items: ["Go","node.js","hono","Python","Java","C","C++","C#"],
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "Figma", "VS Code","Mediapipe"],
  },
];

export const projects: Project[] = [
  {
    id: "1",
    title: "Piyoone's Portfolio",
    description: "自分の開発実績やプロジェクトを整理し、継続的に更新できるポートフォリオサイトを制作中。UIの設計やコンポーネント指向開発を重視し、保守性の高いコードベースを目指しています。",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    repoUrl: "https://github.com/Piyoone3939/myportfolio",
    demoUrl: "https://piyoone.dev",
    thumbnail: "/projects/portfolio-chick.webp",
    period: "Nov 2025 - Present",
    story: "Developing a portfolio site to organize my development achievements and projects, allowing for continuous updates. I prioritize UI design and component-oriented development, aiming for a highly maintainable codebase.",
  },
  {
    id: "2",
    title: "Koconi",
    description: "思い出を地図上に記録するWeb＋Unityアプリを開発中。アプリ自体は未実装ですが、Dockerを用いたマルチコンテナ構成を設計し、自身のパソコンでサーバを立てて、製作したLPをCloudflareを用いてデプロイしました。API設計やDB設計などバックエンド寄りの技術にも踏み込み、モダンな開発環境を構築しています。",
    techStack: ["Docker", "Nginx", "Hono", "TypeScript", "PostgreSQL", "Vite", "Unity"],
    repoUrl: "https://github.com/Piyoone3939/koconi",
    demoUrl: "https://koconi.com",
    thumbnail: "/projects/koconi.png",
    period: "Sep 2025 - Present",
    story: "Developing a Web & Unity application to record memories on a map. While the app itself is still in development, I designed a multi-container architecture using Docker, set up a server on my own machine, and deployed the landing page using Cloudflare. I also delved into backend technologies such as API and DB design, building a modern development environment.",
  },
   {
    id: "3",
    title: "Virtual Driving School",
    description: "MediaPipeを使用したハンドトラッキングにより、Webカメラだけで運転操作ができる3Dドライビングシミュレーター。教習所のコースを模した環境で、直感的な運転練習が可能です。",
    techStack: ["Next.js", "Three.js", "TypeScript", "MediaPipe", "Vercel", "Firebase"],
    repoUrl: "https://github.com/Piyoone3939/driving",
    demoUrl: "https://drivingsupport.vercel.app",
    thumbnail: "/projects/VirtualDrivingSchool.png",
    period: "Dec 2025 - Present",
    story: "A 3D driving simulator that allows driving operations using only a webcam via hand tracking with MediaPipe. It provides an intuitive driving practice experience in an environment mimicking a driving school course.",
    award: "【技育CAMP2025】ハッカソン Vol.15 優秀賞",
  },
  {
    id: "4",
    title: "rungkit",
    description: "AIからMCPで操作できる、PLCのラダー図の開発環境。ラダー図を「直列・並列の木」として持ち、AIが編集した回路をシミュレーターで自分で確かめられます。三菱（MELSEC）とIECに対応し、PLCopen XML なども読み書きできます。ブラウザ版はGoをWebAssemblyにして、ページの中だけで動きます。",
    techStack: ["Go", "MCP", "WebAssembly", "PLCopen XML"],
    repoUrl: "https://github.com/Piyoone3939/rungkit",
    demoUrl: "https://piyoone3939.github.io/rungkit/",
    thumbnail: "/projects/rungkit.jpg",
    period: "Nov 2026 - Present",
    story: "A ladder-logic (PLC) development environment built to be operated by AI over MCP. Ladder diagrams are held as a tree of series and parallel blocks, and the built-in simulator lets the AI verify its own edits. Supports Mitsubishi MELSEC and IEC, reads and writes PLCopen XML, and runs entirely in the browser via Go compiled to WebAssembly. Released as open source and listed in the official MCP registry.",
  },
];

export interface PortfolioData {
  profile: Profile;
  skills: SkillCategory[];
  projects: Project[];
}

export const portfolioData: PortfolioData = {
  profile,
  skills,
  projects,
};

export interface Experience {
  id: string;
  type: "education" | "work" | "internship";
  institution: string;
  position: string;
  startDate: string;    // "2023-04" 形式
  endDate?: string;     // undefined = 現在進行中
  description: string;
  details?: string[];
}

export const experiences: Experience[] = [
  {
    id: "1",
    type: "education",
    institution: "愛知県立昭和高等学校",
    position: "普通科",
    startDate: "2021-04",
    endDate: "2024-03",
    description: "基礎学力を身につけながら、情報分野への興味を深める。",
  },
  {
    id: "2",
    type: "education",
    institution: "中京大学",
    position: "情報工学専攻",
    startDate: "2024-04",
    description: "ソフトウェア工学、アルゴリズム、ネットワークを中心に学習。",
  },
  {
    id: "3",
    type: "work",
    institution: "個人開発",
    position: "Koconi 開発",
    startDate: "2025-09",
    description: "Web+Unityアプリの企画・設計・実装を進行。Dockerマルチコンテナ構成、API/DB設計、Cloudflareデプロイを実践。",
    details: [
      "Docker + Nginx + Hono + PostgreSQL の構成設計",
      "ローカルサーバー運用と公開導線の整備",
    ],
  },
  {
    id: "4",
    type: "work",
    institution: "個人開発",
    position: "Portfolio サイト開発",
    startDate: "2025-11",
    description: "継続更新可能なポートフォリオ基盤を構築。コンポーネント指向で保守性を重視した実装。",
    details: [
      "Next.js + TypeScript + Tailwind CSS でUIを構築",
      "ページ設計とデータ定義を分離して運用性を改善",
    ],
  },
  {
    id: "5",
    type: "work",
    institution: "個人開発 / ハッカソン",
    position: "Virtual Driving School 開発",
    startDate: "2025-12",
    description: "MediaPipeを活用したハンドトラッキング運転シミュレーターを開発し、ハッカソンで優秀賞を受賞。",
    details: [
      "Webカメラ入力による操作体験を実装",
      "技育CAMP2025 ハッカソン Vol.15 優秀賞",
    ],
  },
  {
    id: "6",
    type: "work",
    institution: "展示会",
    position: "技育博2025vol.6 Virtual Driving School展示",
    startDate: "2026-02",
    endDate: "2026-02",
    description: "技育博2025vol.6にて、Virtual Driving Schoolを展示。来場者に体験してもらい、フィードバックを収集。",
    details: [
      "Virtual Driving Schoolの展示とデモンストレーション",
      "来場者からのフィードバック収集と改善点の洗い出し",
    ],
  },
  {
    id: "7",
    type: "internship",
    institution: "株式会社サイバーエージェント",
    position: "Go College",
    startDate: "2026-02",
    endDate: "2026-03",
    description: "Go言語を中心としたバックエンド開発のインターンシップ（4週間）。API実装やパフォーマンス検証を経験し、バックエンドを志すきっかけになった。",
    details: [
      "Go・Redis・PostgreSQL を用いたAPI開発",
      "パフォーマンス検証と、社内配信での成果発表",
    ],
  },

  {
    id: "9",
    type: "internship",
    institution: "就業型インターンシップ（バックエンド）",
    position: "LINEヤフー",
    startDate: "2026-08",
    endDate: "2026-08",
    description: "4週間、現場のチームに入ってバックエンド開発に参加。既存システムの保守・改善を担当し、動いているシステムに安全に変更を加える難しさを学んだ。",
    details: [
      "既存システムの改修と、Perl から Go への移行",
      "オニオンアーキテクチャでの実装",
      "画面の細かな修正を含む、複数タスクの並行対応",
    ],
  },

  {
    id: "8",
    type: "work",
    institution: "個人開発 / OSS",
    position: "rungkit 開発",
    startDate: "2026-11",
    description: "AIからMCPで操作できるラダー図（PLC）の開発環境をGoで開発し、OSSとして公開。AIが書いた回路を、AI自身がシミュレーターで確かめられる仕組みを作った。",
    details: [
      "Go（標準ライブラリのみ）＋オニオンアーキテクチャ、ブラウザ版はWASM",
      "三菱（MELSEC）とIEC形式、PLCopen XMLの読み書きに対応",
      "v0.2.0 をリリースし、MCP公式レジストリに登録。Product Hunt・Zennで公開",
    ],
  },
];