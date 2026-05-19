const createCollegeImage = (name, accent) => {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500">
      <defs>
        <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#071625"/>
          <stop offset="100%" stop-color="${accent}"/>
        </linearGradient>
      </defs>
      <rect width="800" height="500" rx="36" fill="url(#bg)"/>
      <circle cx="640" cy="110" r="120" fill="rgba(255,255,255,0.10)"/>
      <circle cx="180" cy="360" r="150" fill="rgba(255,255,255,0.08)"/>
      <rect x="110" y="120" width="580" height="250" rx="32" fill="rgba(255,255,255,0.08)"/>
      <path d="M160 290 L270 210 L380 290 L490 180 L640 290" fill="none" stroke="rgba(255,255,255,0.32)" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="170" y="305" width="460" height="22" rx="11" fill="rgba(255,255,255,0.22)"/>
      <text x="76" y="440" fill="#fff" font-size="78" font-weight="700" font-family="Arial, Helvetica, sans-serif">${initials}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const colleges = [
  {
    id: 1,
    name: "JOSSA COUNSELLING",
    location: "Online (All India)",
    fees: "₹499 /-",
    cutoff: "JEE Main Rank < 50,000 (Gen)",
    image: createCollegeImage("JOSSA COUNSELLING", "#1d4ed8"),
  },
  {
    id: 2,
    name: "CSAB COUNSELLING",
    location: "Online (All India)",
    fees: "₹499 /-",
    cutoff: "JEE Main Rank up to 1,50,000",
    image: createCollegeImage("CSAB COUNSELLING", "#0f766e"),
  },
  {
    id: 3,
    name: "JAC DELHI COUNSELLING",
    location: "Delhi (Online)",
    fees: "₹499 /-",
    cutoff: "95–99 percentile (Top colleges)",
    image: createCollegeImage("JAC DELHI COUNSELLING", "#7c3aed"),
  },
  {
    id: 4,
    name: "JAC CHANDIGARH COUNSELLING",
    location: "Chandigarh (Online)",
    fees: "₹499 /-",
    cutoff: "80–95 percentile",
    image: createCollegeImage("JAC CHANDIGARH COUNSELLING", "#0369a1"),
  },
  {
    id: 5,
    name: "AKTU COUNSELLING",
    location: "Uttar Pradesh (Online)",
    fees: "₹499 /-",
    cutoff: "60–90 percentile",
    image: createCollegeImage("AKTU COUNSELLING", "#0891b2"),
  },
  {
    id: 6,
    name: "MMMUT COUNSELLING",
    location: "Gorakhpur (Offline + Online)",
    fees: "₹499 /-",
    cutoff: "70–90 percentile",
    image: createCollegeImage("MMMUT COUNSELLING", "#164e63"),
  },
  {
    id: 7,
    name: "HBTU COUNSELLING",
    location: "Kanpur (Offline + Online)",
    fees: "₹499 /-",
    cutoff: "90–97 percentile",
    image: createCollegeImage("HBTU COUNSELLING", "#0f172a"),
  },
  {
    id: 8,
    name: "CSJMU COUNSELLING",
    location: "Kanpur (Online)",
    fees: "₹399 /-",
    cutoff: "50–80 percentile",
    image: createCollegeImage("CSJMU COUNSELLING", "#334155"),
  },
  {
    id: 9,
    name: "MPDTE COUNSELLING",
    location: "Madhya Pradesh (Online)",
    fees: "₹399 /-",
    cutoff: "60–85 percentile",
    image: createCollegeImage("MPDTE COUNSELLING", "#475569"),
  },
  {
    id: 10,
    name: "BITS COUNSELLING",
    location: "Pilani / Goa / Hyderabad",
    fees: "₹499 /-",
    cutoff: "BITSAT Score 240+",
    image: createCollegeImage("BITS COUNSELLING", "#1e293b"),
  },
  {
    id: 11,
    name: "VIT COUNSELLING",
    location: "Vellore / Chennai",
    fees: "₹499 /-",
    cutoff: "VITEEE Rank < 1,00,000",
    image: createCollegeImage("VIT COUNSELLING", "#0f172a"),
  },
];

export const mockUser = {
  name: "Aarav Mehta",
  email: "aarav@example.com",
  phone: "+91 98765 43210",
  role: "Student",
};

export const mockCounsellingEntries = [
  {
    id: 1,
    collegeName: "Apex Institute of Technology",
    category: "General",
    rank: 4212,
    paymentStatus: "Paid",
  },
  {
    id: 2,
    collegeName: "Blue Crest Engineering",
    category: "OBC",
    rank: 8233,
    paymentStatus: "Pending",
  },
];

export const adminCredentials = {
  email: "admin@counselling.com",
  password: "Admin@123",
};

export const adminStudents = [
  { id: 1, name: "Aarav Mehta", email: "aarav@example.com", role: "Student" },
  { id: 2, name: "Ishita Jain", email: "ishita@example.com", role: "Student" },
  { id: 3, name: "Rohan Verma", email: "rohan@example.com", role: "Student" },
  { id: 4, name: "Neha Kapoor", email: "neha@example.com", role: "Student" },
  {
    id: 5,
    name: "Samar Singh",
    email: "samar@example.com",
    role: "Counsellor",
  },
  { id: 6, name: "Kavya Nair", email: "kavya@example.com", role: "Student" },
];

export const adminCounsellingRecords = [
  {
    id: 1,
    studentName: "Aarav Mehta",
    college: "Apex Institute of Technology",
    category: "General",
    rank: 4212,
    paymentStatus: "Paid",
  },
  {
    id: 2,
    studentName: "Ishita Jain",
    college: "North Valley College",
    category: "OBC",
    rank: 6893,
    paymentStatus: "Pending",
  },
  {
    id: 3,
    studentName: "Rohan Verma",
    college: "Sunrise School of Business",
    category: "General",
    rank: 5120,
    paymentStatus: "Paid",
  },
  {
    id: 4,
    studentName: "Neha Kapoor",
    college: "Blue Crest Engineering",
    category: "SC",
    rank: 9320,
    paymentStatus: "Pending",
  },
];

export const adminPayments = [
  {
    id: 1,
    studentName: "Aarav Mehta",
    college: "Apex Institute of Technology",
    status: "Paid",
    paymentId: "PAY-100124",
  },
  {
    id: 2,
    studentName: "Ishita Jain",
    college: "North Valley College",
    status: "Pending",
    paymentId: "PAY-100125",
  },
  {
    id: 3,
    studentName: "Rohan Verma",
    college: "Sunrise School of Business",
    status: "Paid",
    paymentId: "PAY-100126",
  },
  {
    id: 4,
    studentName: "Neha Kapoor",
    college: "Blue Crest Engineering",
    status: "Pending",
    paymentId: "PAY-100127",
  },
];

export const adminMessages = [
  {
    id: 1,
    title: "Document Verification Window",
    message: "Students must upload all required documents before 30 April.",
    createdAt: "17 Apr 2026, 09:30 AM",
  },
  {
    id: 2,
    title: "Payment Reminder",
    message:
      "Pending payment candidates should complete payment within 48 hours.",
    createdAt: "17 Apr 2026, 11:00 AM",
  },
];
