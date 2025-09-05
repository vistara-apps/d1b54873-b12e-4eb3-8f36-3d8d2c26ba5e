export interface User {
  userId: string;
  username: string;
  bio?: string;
  learningInterests: string[];
  farcasterId?: string;
  avatar?: string;
}

export interface LearningPath {
  pathId: string;
  title: string;
  description: string;
  skill: string;
  resources: Resource[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  enrolledCount: number;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  url: string;
  type: 'article' | 'video' | 'course' | 'tutorial';
  duration?: string;
}

export interface Post {
  postId: string;
  authorId: string;
  author: User;
  content: string;
  type: 'question' | 'resource' | 'project_submission' | 'discussion';
  createdAt: string;
  likes: number;
  comments: Comment[];
  tags: string[];
  isLiked?: boolean;
}

export interface Comment {
  id: string;
  authorId: string;
  author: User;
  content: string;
  createdAt: string;
  likes: number;
}

export interface ProjectSubmission {
  submissionId: string;
  userId: string;
  user: User;
  title: string;
  description: string;
  submissionUrl: string;
  feedback: Feedback[];
  createdAt: string;
  status: 'pending' | 'reviewed' | 'featured';
}

export interface Feedback {
  id: string;
  reviewerId: string;
  reviewer: User;
  content: string;
  rating: number;
  createdAt: string;
}

export interface StudyGroup {
  groupId: string;
  name: string;
  description: string;
  members: User[];
  maxMembers: number;
  schedule: string;
  skill: string;
  createdAt: string;
  isJoined?: boolean;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  isActive?: boolean;
}
