export interface Course {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  lessons: number;
  thumbnail?: string;
  description?: string;
  category?: string;
  rating?: number;
  students?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  duration: number; // in minutes
  videoUrl?: string;
  content?: string;
  order: number;
  completed: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserProgress {
  userId: string;
  courseId: string;
  progress: number;
  completedLessons: string[];
  lastAccessedAt: string;
  enrolledAt: string;
}

export interface Activity {
  id: string;
  userId: string;
  type: "lesson" | "quiz" | "assignment";
  courseId: string;
  title: string;
  status: "completed" | "in-progress" | "pending";
  timestamp: string;
  score?: number;
}
