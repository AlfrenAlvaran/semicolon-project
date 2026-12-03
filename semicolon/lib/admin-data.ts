// Mock data for the Super Administrator screens. Replace with real API calls later.

export type UserRole = "student" | "instructor" | "admin" | "coordinator";
export type UserStatus = "active" | "suspended";

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  lastActive: string;
};

export const ROLE_LABEL: Record<UserRole, string> = {
  student: "Student",
  instructor: "Instructor",
  admin: "Super administrator",
  coordinator: "Department coordinator",
};

export const USERS: AdminUser[] = [
  { id: "u1", name: "Amara Okafor", email: "amara.okafor@riverside.edu", role: "admin", status: "active", lastActive: "Today, 10:02" },
  { id: "u2", name: "Daniel Reyes", email: "d.reyes@riverside.edu", role: "instructor", status: "active", lastActive: "Today, 09:41" },
  { id: "u3", name: "Priya Nair", email: "priya.nair@riverside.edu", role: "instructor", status: "active", lastActive: "Yesterday" },
  { id: "u4", name: "Lucas Moreau", email: "lucas.moreau@student.riverside.edu", role: "student", status: "active", lastActive: "Today, 10:15" },
  { id: "u5", name: "Hana Takeda", email: "hana.takeda@student.riverside.edu", role: "student", status: "active", lastActive: "Today, 08:20" },
  { id: "u6", name: "Samuel Boateng", email: "s.boateng@student.riverside.edu", role: "student", status: "suspended", lastActive: "3 weeks ago" },
  { id: "u7", name: "Elena Petrova", email: "elena.petrova@riverside.edu", role: "coordinator", status: "active", lastActive: "Yesterday" },
  { id: "u8", name: "Marcus Lindqvist", email: "m.lindqvist@student.riverside.edu", role: "student", status: "active", lastActive: "2 days ago" },
  { id: "u9", name: "Sofia Alvarez", email: "sofia.alvarez@student.riverside.edu", role: "student", status: "active", lastActive: "Today, 07:55" },
  { id: "u10", name: "Kwame Mensah", email: "k.mensah@riverside.edu", role: "instructor", status: "suspended", lastActive: "2 months ago" },
  { id: "u11", name: "Mei Lin Chen", email: "meilin.chen@student.riverside.edu", role: "student", status: "active", lastActive: "Today, 09:12" },
  { id: "u12", name: "Tomás Herrera", email: "t.herrera@student.riverside.edu", role: "student", status: "active", lastActive: "4 days ago" },
];

export const ROLE_TOTALS: { role: UserRole; count: number }[] = [
  { role: "student", count: 1102 },
  { role: "instructor", count: 61 },
  { role: "coordinator", count: 8 },
  { role: "admin", count: 3 },
];

export type Registration = {
  id: string;
  name: string;
  email: string;
  role: "student" | "instructor";
  institution: string;
  submittedAt: string;
  note?: string;
};

export const REGISTRATIONS: Registration[] = [
  { id: "r1", name: "Dr. Rahul Mehta", email: "rahul.mehta@northgate.edu", role: "instructor", institution: "Northgate University", submittedAt: "Today, 09:30", note: "Teaches Introduction to Python and Data Structures." },
  { id: "r2", name: "Chloe Bennett", email: "chloe.bennett@riverside.edu", role: "instructor", institution: "Riverside College", submittedAt: "Yesterday, 16:12" },
  { id: "r3", name: "Ibrahim Yusuf", email: "ibrahim.yusuf@student.riverside.edu", role: "student", institution: "Riverside College", submittedAt: "Yesterday, 11:48", note: "Class code CS101-A" },
  { id: "r4", name: "Nora Fischer", email: "nora.fischer@gmail.com", role: "student", institution: "Not given", submittedAt: "2 days ago", note: "Personal email address, no class code." },
  { id: "r5", name: "Victor Santos", email: "victor.santos@student.riverside.edu", role: "student", institution: "Riverside College", submittedAt: "2 days ago", note: "Class code CS101-B" },
];

export type ActivityKind = "account" | "course" | "submission" | "security" | "system";
export type Severity = "info" | "warning" | "error";

export type ActivityItem = {
  id: string;
  time: string;
  actor: string;
  action: string;
  target: string;
  kind: ActivityKind;
  severity: Severity;
};

export const KIND_LABEL: Record<ActivityKind, string> = {
  account: "Account",
  course: "Course",
  submission: "Submission",
  security: "Security",
  system: "System",
};

export const ACTIVITY: ActivityItem[] = [
  { id: "a1", time: "2026-12-03 10:15", actor: "Lucas Moreau", action: "Submitted solution", target: "Reverse words (Python)", kind: "submission", severity: "info" },
  { id: "a2", time: "2026-12-03 10:02", actor: "Amara Okafor", action: "Signed in", target: "Admin console", kind: "security", severity: "info" },
  { id: "a3", time: "2026-12-03 09:58", actor: "Code runner", action: "Job timed out after 10 s", target: "Submission #48213 (Java)", kind: "system", severity: "warning" },
  { id: "a4", time: "2026-12-03 09:41", actor: "Daniel Reyes", action: "Published lesson", target: "Loops and iteration", kind: "course", severity: "info" },
  { id: "a5", time: "2026-12-03 09:30", actor: "Rahul Mehta", action: "Requested instructor account", target: "Northgate University", kind: "account", severity: "info" },
  { id: "a6", time: "2026-12-03 08:47", actor: "Unknown", action: "5 failed sign-in attempts", target: "s.boateng@student.riverside.edu", kind: "security", severity: "warning" },
  { id: "a7", time: "2026-12-03 08:12", actor: "Code runner", action: "Worker restarted", target: "runner-02", kind: "system", severity: "error" },
  { id: "a8", time: "2026-12-02 17:20", actor: "Priya Nair", action: "Assigned quiz to class", target: "CS101-A", kind: "course", severity: "info" },
  { id: "a9", time: "2026-12-02 16:12", actor: "Chloe Bennett", action: "Requested instructor account", target: "Riverside College", kind: "account", severity: "info" },
  { id: "a10", time: "2026-12-02 14:03", actor: "Amara Okafor", action: "Suspended account", target: "Kwame Mensah", kind: "account", severity: "warning" },
  { id: "a11", time: "2026-12-02 11:48", actor: "Ibrahim Yusuf", action: "Requested student account", target: "Class code CS101-A", kind: "account", severity: "info" },
  { id: "a12", time: "2026-12-02 09:05", actor: "Amara Okafor", action: "Turned on language", target: "Java 21", kind: "system", severity: "info" },
  { id: "a13", time: "2026-12-01 15:30", actor: "Elena Petrova", action: "Generated department report", target: "Computer Science, November", kind: "course", severity: "info" },
  { id: "a14", time: "2026-12-01 10:10", actor: "Amara Okafor", action: "Changed setting", target: "Minimum password length: 10", kind: "system", severity: "info" },
  { id: "a15", time: "2026-11-30 22:41", actor: "Database", action: "Nightly backup completed", target: "4.2 GB", kind: "system", severity: "info" },
  { id: "a16", time: "2026-11-30 13:22", actor: "Hana Takeda", action: "Reset password", target: "Own account", kind: "security", severity: "info" },
];

export type Language = {
  id: string;
  name: string;
  version: string;
  ext: string;
  enabled: boolean;
  timeoutSec: number;
  memoryMb: number;
  share: number; // percent of all submissions
  passRate: number; // percent of submissions that pass every test
};

export const LANGUAGE_CONFIG: Language[] = [
  { id: "python", name: "Python", version: "3.12", ext: ".py", enabled: true, timeoutSec: 10, memoryMb: 256, share: 54, passRate: 74 },
  { id: "javascript", name: "JavaScript", version: "Node 22", ext: ".js", enabled: true, timeoutSec: 10, memoryMb: 256, share: 23, passRate: 69 },
  { id: "java", name: "Java", version: "21", ext: ".java", enabled: true, timeoutSec: 15, memoryMb: 512, share: 18, passRate: 63 },
  { id: "cpp", name: "C++", version: "17", ext: ".cpp", enabled: false, timeoutSec: 10, memoryMb: 256, share: 5, passRate: 58 },
  { id: "csharp", name: "C#", version: ".NET 8", ext: ".cs", enabled: false, timeoutSec: 15, memoryMb: 512, share: 0, passRate: 0 },
  { id: "go", name: "Go", version: "1.23", ext: ".go", enabled: false, timeoutSec: 10, memoryMb: 256, share: 0, passRate: 0 },
];

export const COMPLETION_BY_DEPARTMENT = [
  { label: "Computer Science", value: 78 },
  { label: "Information Technology", value: 71 },
  { label: "Engineering", value: 64 },
  { label: "Mathematics", value: 58 },
];

// 30 days of data, oldest first, ending on 2026-12-03.
export const SUBMISSIONS_30 = [
  312, 355, 401, 388, 142, 98, 340, 372, 418, 430, 405, 160, 112, 365, 398, 441, 452, 437, 171, 120, 380, 412, 459, 470, 446, 183, 131, 402, 431, 438,
];
export const NEW_USERS_30 = [
  6, 9, 14, 11, 3, 2, 8, 10, 15, 12, 9, 3, 2, 9, 13, 18, 16, 11, 4, 3, 10, 14, 19, 22, 17, 5, 4, 12, 16, 9,
];
export const PASS_RATE_30 = [
  66, 68, 67, 69, 70, 71, 68, 70, 72, 71, 73, 72, 70, 71, 72, 74, 73, 72, 71, 73, 72, 73, 74, 75, 73, 72, 74, 73, 72, 71,
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Labels like "Nov 21" for the last `n` days ending on 2026-12-03. */
export function dayLabels(n: number): string[] {
  const end = Date.UTC(2026, 11, 3);
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(end - (n - 1 - i) * 86_400_000);
    return `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`;
  });
}

export const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
export const avg = (xs: number[]) => (xs.length ? sum(xs) / xs.length : 0);
