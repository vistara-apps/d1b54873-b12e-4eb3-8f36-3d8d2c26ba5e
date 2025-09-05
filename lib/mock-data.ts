import { User, LearningPath, Post, ProjectSubmission, StudyGroup } from './types';

export const mockUsers: User[] = [
  {
    userId: '1',
    username: 'alex_dev',
    bio: 'Full-stack developer passionate about Web3',
    learningInterests: ['React', 'Blockchain', 'TypeScript'],
    farcasterId: 'alex.eth',
    avatar: '👨‍💻'
  },
  {
    userId: '2',
    username: 'sarah_design',
    bio: 'UI/UX designer exploring DeFi',
    learningInterests: ['Design Systems', 'Figma', 'DeFi'],
    farcasterId: 'sarah.eth',
    avatar: '👩‍🎨'
  },
  {
    userId: '3',
    username: 'mike_crypto',
    bio: 'Blockchain researcher and educator',
    learningInterests: ['Smart Contracts', 'Solidity', 'DeFi'],
    farcasterId: 'mike.eth',
    avatar: '🧑‍🔬'
  }
];

export const mockLearningPaths: LearningPath[] = [
  {
    pathId: '1',
    title: 'React Fundamentals',
    description: 'Master the basics of React development with hooks, components, and state management.',
    skill: 'React',
    difficulty: 'beginner',
    estimatedTime: '4 weeks',
    enrolledCount: 1234,
    resources: [
      {
        id: '1',
        title: 'React Official Tutorial',
        description: 'Learn React from the official documentation',
        url: 'https://react.dev/tutorial',
        type: 'tutorial',
        duration: '2 hours'
      },
      {
        id: '2',
        title: 'Understanding React Hooks',
        description: 'Deep dive into React hooks and their usage',
        url: 'https://example.com/hooks',
        type: 'video',
        duration: '45 minutes'
      }
    ]
  },
  {
    pathId: '2',
    title: 'Web3 Development',
    description: 'Build decentralized applications with Ethereum and smart contracts.',
    skill: 'Blockchain',
    difficulty: 'intermediate',
    estimatedTime: '8 weeks',
    enrolledCount: 856,
    resources: [
      {
        id: '3',
        title: 'Solidity Basics',
        description: 'Learn smart contract development',
        url: 'https://example.com/solidity',
        type: 'course',
        duration: '3 hours'
      }
    ]
  },
  {
    pathId: '3',
    title: 'TypeScript Mastery',
    description: 'Advanced TypeScript patterns and best practices for large applications.',
    skill: 'TypeScript',
    difficulty: 'advanced',
    estimatedTime: '6 weeks',
    enrolledCount: 642,
    resources: [
      {
        id: '4',
        title: 'Advanced TypeScript Patterns',
        description: 'Learn complex TypeScript patterns',
        url: 'https://example.com/ts-patterns',
        type: 'article',
        duration: '30 minutes'
      }
    ]
  }
];

export const mockPosts: Post[] = [
  {
    postId: '1',
    authorId: '1',
    author: mockUsers[0],
    content: 'Just finished the React Fundamentals path! The hooks section was incredibly helpful. Anyone else working through this?',
    type: 'discussion',
    createdAt: '2024-01-15T10:30:00Z',
    likes: 12,
    comments: [],
    tags: ['React', 'Learning'],
    isLiked: false
  },
  {
    postId: '2',
    authorId: '2',
    author: mockUsers[1],
    content: 'How do you handle state management in large React applications? Looking for best practices and recommendations.',
    type: 'question',
    createdAt: '2024-01-15T09:15:00Z',
    likes: 8,
    comments: [],
    tags: ['React', 'State Management'],
    isLiked: true
  },
  {
    postId: '3',
    authorId: '3',
    author: mockUsers[2],
    content: 'Check out this amazing resource for learning Solidity: https://example.com/solidity-guide',
    type: 'resource',
    createdAt: '2024-01-15T08:45:00Z',
    likes: 15,
    comments: [],
    tags: ['Solidity', 'Blockchain'],
    isLiked: false
  }
];

export const mockProjectSubmissions: ProjectSubmission[] = [
  {
    submissionId: '1',
    userId: '1',
    user: mockUsers[0],
    title: 'Todo App with React Hooks',
    description: 'A simple todo application built with React hooks and local storage.',
    submissionUrl: 'https://github.com/alex/todo-app',
    feedback: [],
    createdAt: '2024-01-15T11:00:00Z',
    status: 'pending'
  },
  {
    submissionId: '2',
    userId: '2',
    user: mockUsers[1],
    title: 'DeFi Dashboard Design',
    description: 'UI/UX design for a DeFi portfolio tracking dashboard.',
    submissionUrl: 'https://figma.com/design/defi-dashboard',
    feedback: [],
    createdAt: '2024-01-15T10:15:00Z',
    status: 'reviewed'
  }
];

export const mockStudyGroups: StudyGroup[] = [
  {
    groupId: '1',
    name: 'React Beginners',
    description: 'Weekly study sessions for React fundamentals',
    members: [mockUsers[0], mockUsers[1]],
    maxMembers: 6,
    schedule: 'Wednesdays 7PM EST',
    skill: 'React',
    createdAt: '2024-01-10T00:00:00Z',
    isJoined: false
  },
  {
    groupId: '2',
    name: 'Web3 Builders',
    description: 'Building DApps together and sharing knowledge',
    members: [mockUsers[2]],
    maxMembers: 8,
    schedule: 'Saturdays 2PM EST',
    skill: 'Blockchain',
    createdAt: '2024-01-12T00:00:00Z',
    isJoined: true
  }
];
