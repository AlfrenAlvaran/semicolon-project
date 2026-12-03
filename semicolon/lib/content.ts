// All copy lives here so you can rename the product or edit text in one place.

export const BRAND = "Semicolon";

export type Role = {
  id: string;
  name: string;
  optional?: boolean;
  summary: string;
  abilities: string[];
};

export const ROLES: Role[] = [
  {
    id: "student",
    name: "Student",
    summary: "Learn, write code, and see exactly which tests pass.",
    abilities: [
      "Join an assigned class",
      "Open programming courses",
      "Read lessons and worked examples",
      "Solve exercises in the browser",
      "Write and run source code",
      "Submit programming assessments",
      "See test results and feedback",
      "Track personal progress",
      "Earn achievements and climb leaderboards",
    ],
  },
  {
    id: "instructor",
    name: "Instructor",
    summary: "Build courses, set the tests, and review every submission.",
    abilities: [
      "Create and manage courses",
      "Publish programming lessons",
      "Create coding exercises",
      "Configure test cases",
      "Create quizzes and coding assessments",
      "Assign activities to classes",
      "Monitor student submissions",
      "View individual and class performance",
      "Give feedback and grade manually when needed",
    ],
  },
  {
    id: "admin",
    name: "Super administrator",
    summary: "Run the whole platform: people, languages, settings, and activity.",
    abilities: [
      "Manage user accounts",
      "Manage instructor and student registrations",
      "Configure programming languages",
      "Monitor platform activity",
      "Manage system settings",
      "View system-wide analytics",
    ],
  },
  {
    id: "coordinator",
    name: "Department coordinator",
    optional: true,
    summary: "Oversee teaching quality across a department without touching the classroom.",
    abilities: [
      "View instructor and class performance",
      "Monitor course completion",
      "Review assessment summaries",
      "Generate department reports",
    ],
  },
];

export const STEPS = [
  {
    who: "Instructor",
    title: "Write the exercise and its tests",
    body: "Describe the problem, add the test cases, and publish it to a course.",
  },
  {
    who: "Instructor",
    title: "Assign it to a class",
    body: "Pick the class and a due date. Students see it the next time they sign in.",
  },
  {
    who: "Student",
    title: "Write code and run it",
    body: "Students code in the browser, run the tests as often as they like, then submit.",
  },
  {
    who: "Everyone",
    title: "Review results together",
    body: "Students get feedback straight away. Instructors see each submission and the class trend. Coordinators see the summary.",
  },
];

export const LANGUAGES = [
  { id: "python", name: "Python", version: "3.12", on: true },
  { id: "javascript", name: "JavaScript", version: "Node 22", on: true },
  { id: "java", name: "Java", version: "21", on: true },
  { id: "cpp", name: "C++", version: "17", on: false },
  { id: "csharp", name: "C#", version: ".NET 8", on: false },
  { id: "go", name: "Go", version: "1.23", on: false },
];
