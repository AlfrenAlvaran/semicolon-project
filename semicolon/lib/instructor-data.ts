// Mock data for the Instructor screens. Replace with real API calls later.

export const INSTRUCTOR = { name: "Daniel Reyes", title: "Instructor" };

export const LANGUAGES = [
  "Python 3.12",
  "Java 21",
  "JavaScript (Node 22)",
  "C++ 20",
] as const;

export type ClassInfo = {
  id: string;
  name: string;
  courseId: string;
  code: string; // join code students type to enroll
  students: number;
  avgScore: number;
  completion: number;
};

export type Course = {
  id: string;
  title: string;
  language: string;
  description: string;
  status: "draft" | "published";
};

export type Lesson = {
  id: string;
  courseId: string;
  title: string;
  minutes: number;
  body: string;
  status: "draft" | "published";
};

export type TestCase = {
  id: string;
  input: string;
  expected: string;
  hidden: boolean;
  points: number;
};

export type Exercise = {
  id: string;
  courseId: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  statement: string;
  starter: string;
  tests: TestCase[];
};

export type Question = {
  id: string;
  prompt: string;
  options: string[];
  correct: number;
};

export type Assessment = {
  id: string;
  courseId: string;
  title: string;
  kind: "quiz" | "coding";
  minutes: number;
  passMark: number;
  status: "draft" | "published";
  questions: Question[]; // quizzes
  exerciseIds: string[]; // coding assessments
};

export type Assignment = {
  id: string;
  kind: "exercise" | "assessment";
  itemId: string;
  classId: string;
  due: string; // yyyy-mm-dd
};

export type Submission = {
  id: string;
  student: string;
  classId: string;
  itemTitle: string;
  language: string;
  passed: number;
  total: number;
  submitted: string;
  code: string;
  status: "needs-review" | "graded";
  grade?: number;
  feedback?: string;
};

export type StudentPerf = {
  id: string;
  name: string;
  classId: string;
  avgScore: number;
  submitted: number;
  assigned: number;
  trend: number[]; // last 6 scores
};

export const COURSES: Course[] = [
  {
    id: "co1",
    title: "Intro to Python",
    language: "Python 3.12",
    description:
      "Variables, loops, functions and lists for first-time programmers.",
    status: "published",
  },
  {
    id: "co2",
    title: "Java Data Structures",
    language: "Java 21",
    description: "Linked lists, stacks, queues, trees and Big-O.",
    status: "published",
  },
  {
    id: "co3",
    title: "Web Basics with JavaScript",
    language: "JavaScript (Node 22)",
    description: "Core JavaScript before touching the browser.",
    status: "draft",
  },
];

export const CLASSES: ClassInfo[] = [
  {
    id: "c1",
    name: "CS101 Section A",
    courseId: "co1",
    code: "PY-A7K2",
    students: 34,
    avgScore: 78,
    completion: 71,
  },
  {
    id: "c2",
    name: "CS101 Section B",
    courseId: "co1",
    code: "PY-B4M9",
    students: 31,
    avgScore: 74,
    completion: 65,
  },
  {
    id: "c3",
    name: "CS210 Data Structures",
    courseId: "co2",
    code: "DS-C8X3",
    students: 27,
    avgScore: 69,
    completion: 58,
  },
];

export const LESSONS: Lesson[] = [
  {
    id: "l1",
    courseId: "co1",
    title: "Your first program",
    minutes: 15,
    body: "Print text, read input and run code in the browser.",
    status: "published",
  },
  {
    id: "l2",
    courseId: "co1",
    title: "Loops and lists",
    minutes: 25,
    body: "for and while loops, building and slicing lists.",
    status: "published",
  },
  {
    id: "l3",
    courseId: "co1",
    title: "Writing functions",
    minutes: 20,
    body: "Parameters, return values and scope.",
    status: "draft",
  },
  {
    id: "l4",
    courseId: "co2",
    title: "Linked lists",
    minutes: 30,
    body: "Nodes, pointers, insertion and deletion.",
    status: "published",
  },
  {
    id: "l5",
    courseId: "co2",
    title: "Big-O in practice",
    minutes: 25,
    body: "Reading loops to estimate cost.",
    status: "draft",
  },
];

export const EXERCISES: Exercise[] = [
  {
    id: "e1",
    courseId: "co1",
    title: "Sum of a list",
    difficulty: "Easy",
    statement:
      "Write sum_list(nums) that returns the sum of a list of integers.",
    starter: "def sum_list(nums):\n    pass\n",
    tests: [
      { id: "t1", input: "[1, 2, 3]", expected: "6", hidden: false, points: 1 },
      { id: "t2", input: "[]", expected: "0", hidden: false, points: 1 },
      {
        id: "t3",
        input: "[-5, 5, 10]",
        expected: "10",
        hidden: true,
        points: 2,
      },
    ],
  },
  {
    id: "e2",
    courseId: "co2",
    title: "Reverse a linked list",
    difficulty: "Medium",
    statement: "Reverse a singly linked list in place and return the new head.",
    starter: "class Node { int val; Node next; }\n",
    tests: [
      {
        id: "t4",
        input: "1->2->3",
        expected: "3->2->1",
        hidden: false,
        points: 2,
      },
      { id: "t5", input: "1", expected: "1", hidden: true, points: 1 },
    ],
  },
];

export const ASSESSMENTS: Assessment[] = [
  {
    id: "a1",
    courseId: "co1",
    title: "Python basics quiz",
    kind: "quiz",
    minutes: 20,
    passMark: 60,
    status: "published",
    exerciseIds: [],
    questions: [
      {
        id: "q1",
        prompt: "What does len([4, 5, 6]) return?",
        options: ["2", "3", "4", "6"],
        correct: 1,
      },
      {
        id: "q2",
        prompt: "Which keyword defines a function in Python?",
        options: ["func", "define", "def", "fn"],
        correct: 2,
      },
    ],
  },
  {
    id: "a2",
    courseId: "co2",
    title: "Linked list practical",
    kind: "coding",
    minutes: 60,
    passMark: 70,
    status: "draft",
    exerciseIds: ["e2"],
    questions: [],
  },
];

export const ASSIGNMENTS: Assignment[] = [
  {
    id: "as1",
    kind: "exercise",
    itemId: "e1",
    classId: "c1",
    due: "2026-12-11",
  },
  {
    id: "as2",
    kind: "assessment",
    itemId: "a1",
    classId: "c2",
    due: "2026-12-11",
  },
  {
    id: "as3",
    kind: "exercise",
    itemId: "e2",
    classId: "c3",
    due: "2026-12-14",
  },
];

export const SUBMISSIONS: Submission[] = [
  {
    id: "s1",
    student: "Lucas Moreau",
    classId: "c1",
    itemTitle: "Sum of a list",
    language: "Python 3.12",
    passed: 3,
    total: 4,
    submitted: "Today, 10:15",
    code: "def sum_list(nums):\n    t = 0\n    for n in nums:\n        t += n\n    return t\n",
    status: "needs-review",
  },
  {
    id: "s2",
    student: "Hana Takeda",
    classId: "c1",
    itemTitle: "Sum of a list",
    language: "Python 3.12",
    passed: 4,
    total: 4,
    submitted: "Today, 08:20",
    code: "def sum_list(nums):\n    return sum(nums)\n",
    status: "needs-review",
  },
  {
    id: "s3",
    student: "Sofia Alvarez",
    classId: "c2",
    itemTitle: "Python basics quiz",
    language: "Quiz",
    passed: 1,
    total: 2,
    submitted: "Today, 07:55",
    code: "Answers: Q1 = 3, Q2 = fn",
    status: "needs-review",
  },
  {
    id: "s4",
    student: "Marcus Lindqvist",
    classId: "c3",
    itemTitle: "Reverse a linked list",
    language: "Java 21",
    passed: 1,
    total: 2,
    submitted: "Yesterday, 22:30",
    code: "Node reverse(Node h) {\n  Node prev = null;\n  while (h != null) {\n    Node n = h.next; h.next = prev; prev = h; h = n;\n  }\n  return prev;\n}\n",
    status: "needs-review",
  },
  {
    id: "s5",
    student: "Mei Lin Chen",
    classId: "c3",
    itemTitle: "Reverse a linked list",
    language: "Java 21",
    passed: 2,
    total: 2,
    submitted: "Yesterday, 18:02",
    code: "// recursive solution",
    status: "graded",
    grade: 95,
    feedback: "Clean and well tested.",
  },
  {
    id: "s6",
    student: "Tomás Herrera",
    classId: "c2",
    itemTitle: "Python basics quiz",
    language: "Quiz",
    passed: 2,
    total: 2,
    submitted: "2 days ago",
    code: "Answers: Q1 = 3, Q2 = def",
    status: "graded",
    grade: 100,
    feedback: "Perfect.",
  },
];

export const STUDENTS: StudentPerf[] = [
  {
    id: "p1",
    name: "Lucas Moreau",
    classId: "c1",
    avgScore: 82,
    submitted: 9,
    assigned: 10,
    trend: [70, 74, 80, 78, 85, 88],
  },
  {
    id: "p2",
    name: "Hana Takeda",
    classId: "c1",
    avgScore: 94,
    submitted: 10,
    assigned: 10,
    trend: [90, 92, 95, 93, 96, 97],
  },
  {
    id: "p3",
    name: "Sofia Alvarez",
    classId: "c2",
    avgScore: 61,
    submitted: 6,
    assigned: 10,
    trend: [75, 68, 60, 58, 55, 52],
  },
  {
    id: "p4",
    name: "Tomás Herrera",
    classId: "c2",
    avgScore: 77,
    submitted: 8,
    assigned: 10,
    trend: [70, 72, 78, 75, 80, 82],
  },
  {
    id: "p5",
    name: "Marcus Lindqvist",
    classId: "c3",
    avgScore: 66,
    submitted: 5,
    assigned: 8,
    trend: [60, 62, 65, 70, 64, 68],
  },
  {
    id: "p6",
    name: "Mei Lin Chen",
    classId: "c3",
    avgScore: 91,
    submitted: 8,
    assigned: 8,
    trend: [85, 88, 90, 92, 94, 95],
  },
];

export const uid = (p: string) =>
  `${p}${Math.random().toString(36).slice(2, 8)}`;
export const courseTitle = (id: string) =>
  COURSES.find((c) => c.id === id)?.title ?? id;
export const className = (id: string) =>
  CLASSES.find((c) => c.id === id)?.name ?? id;
