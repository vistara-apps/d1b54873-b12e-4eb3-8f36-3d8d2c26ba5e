# EduVibe Connect - Community-Driven Learning Platform

A Next.js Base Mini App that enables community-driven learning through curated learning paths, expert Q&A, project peer review, and study group matching.

## 🚀 Features

### Core Features
- **Curated Learning Paths**: Organized sequences of learning resources tailored to specific skills
- **Expert Q&A Forum**: Direct answers and insights from experienced community members
- **Project Peer Review**: Submit projects for constructive feedback from the community
- **Study Group Matching**: Connect with learners who have similar goals and schedules

### Technical Features
- **Base Mini App**: Optimized for Base blockchain integration
- **Farcaster Integration**: Native social primitives and decentralized identity
- **AI-Powered**: OpenAI integration for content moderation, question responses, and tagging
- **Real-time Updates**: Supabase real-time subscriptions
- **Wallet Authentication**: Privy integration for seamless wallet and Farcaster login
- **Micro-transactions**: Pay-per-use model for premium features

## 🛠 Tech Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand with persistence
- **Authentication**: Privy (Wallet + Farcaster)
- **Database**: Supabase (PostgreSQL)
- **AI**: OpenAI GPT-3.5-turbo
- **Blockchain**: Base (via OnchainKit)
- **Social**: Farcaster (via Neynar API)
- **Animations**: Framer Motion
- **Data Fetching**: TanStack Query

## 📋 Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account and project
- Privy account and app
- OpenAI API key
- Neynar API key (for Farcaster)
- Base RPC endpoint

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd eduvibe-connect
npm install
```

### 2. Environment Setup

Copy the environment template:

```bash
cp .env.example .env.local
```

Fill in your environment variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Privy Configuration
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
PRIVY_APP_SECRET=your_privy_app_secret

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key

# Farcaster/Neynar Configuration
NEYNAR_API_KEY=your_neynar_api_key

# Base Configuration
NEXT_PUBLIC_CHAIN_ID=8453
NEXT_PUBLIC_RPC_URL=https://mainnet.base.org

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME=EduVibe Connect
```

### 3. Database Setup

Run the following SQL in your Supabase SQL editor to create the required tables:

```sql
-- Users table
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  bio TEXT,
  learning_interests TEXT[] DEFAULT '{}',
  farcaster_id TEXT,
  avatar TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Learning paths table
CREATE TABLE learning_paths (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  skill TEXT NOT NULL,
  resources JSONB DEFAULT '[]',
  difficulty TEXT CHECK (difficulty IN ('beginner', 'intermediate', 'advanced')),
  estimated_time TEXT NOT NULL,
  enrolled_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Posts table
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  type TEXT CHECK (type IN ('question', 'resource', 'project_submission', 'discussion')),
  likes INTEGER DEFAULT 0,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Comments table
CREATE TABLE comments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Project submissions table
CREATE TABLE project_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  submission_url TEXT NOT NULL,
  status TEXT CHECK (status IN ('pending', 'reviewed', 'featured')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Study groups table
CREATE TABLE study_groups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  max_members INTEGER DEFAULT 10,
  schedule TEXT NOT NULL,
  skill TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Study group members table
CREATE TABLE study_group_members (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  group_id UUID REFERENCES study_groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(group_id, user_id)
);

-- Feedback table
CREATE TABLE feedback (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  submission_id UUID REFERENCES project_submissions(id) ON DELETE CASCADE,
  reviewer_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Post likes table
CREATE TABLE post_likes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(post_id, user_id)
);

-- Functions for like counting
CREATE OR REPLACE FUNCTION increment_post_likes(post_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE posts SET likes = likes + 1 WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION decrement_post_likes(post_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE posts SET likes = GREATEST(likes - 1, 0) WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_group_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;

-- Basic RLS policies (adjust based on your needs)
CREATE POLICY "Public read access" ON users FOR SELECT USING (true);
CREATE POLICY "Public read access" ON learning_paths FOR SELECT USING (true);
CREATE POLICY "Public read access" ON posts FOR SELECT USING (true);
CREATE POLICY "Public read access" ON comments FOR SELECT USING (true);
CREATE POLICY "Public read access" ON project_submissions FOR SELECT USING (true);
CREATE POLICY "Public read access" ON study_groups FOR SELECT USING (true);
CREATE POLICY "Public read access" ON study_group_members FOR SELECT USING (true);
CREATE POLICY "Public read access" ON feedback FOR SELECT USING (true);
CREATE POLICY "Public read access" ON post_likes FOR SELECT USING (true);
```

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 🏗 Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── community/         # Community page
│   ├── groups/           # Study groups page
│   ├── profile/          # User profile page
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── providers.tsx     # App providers
├── components/            # React components
│   ├── features/         # Feature-specific components
│   ├── layout/           # Layout components
│   └── ui/               # Reusable UI components
├── lib/                  # Utilities and configurations
│   ├── hooks/            # Custom React hooks
│   ├── services/         # API services
│   ├── store/            # State management
│   ├── supabase.ts       # Supabase client
│   ├── types.ts          # TypeScript types
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## 🎨 Design System

The app uses a custom design system with the following tokens:

### Colors
- **Primary**: `hsl(240 80% 50%)` - Blue
- **Accent**: `hsl(170 70% 45%)` - Teal
- **Background**: `hsl(230 15% 10%)` - Dark blue-gray
- **Surface**: `hsl(230 15% 15%)` - Lighter dark blue-gray
- **Text Primary**: `hsl(0 0% 95%)` - Near white
- **Text Secondary**: `hsl(0 0% 70%)` - Light gray

### Typography
- **Display**: `text-3xl font-bold`
- **Heading**: `text-xl font-semibold`
- **Body**: `text-base font-normal leading-7`
- **Caption**: `text-sm font-light`

### Spacing
- **Small**: `8px`
- **Medium**: `12px`
- **Large**: `20px`
- **Extra Large**: `32px`

## 🔧 API Endpoints

### Authentication
- `POST /api/auth` - Create/update user
- `GET /api/auth?userId=<id>` - Get user by ID
- `PUT /api/auth` - Update user profile

### Posts
- `GET /api/posts` - Get posts (with optional filters)
- `POST /api/posts` - Create new post
- `POST /api/posts/[id]/like` - Like/unlike post

### Learning Paths
- `GET /api/learning-paths` - Get learning paths
- `POST /api/learning-paths` - Create learning path

### Study Groups
- `GET /api/study-groups` - Get study groups
- `POST /api/study-groups/[id]/join` - Join/leave group

### Project Submissions
- `GET /api/project-submissions` - Get submissions
- `POST /api/project-submissions` - Create submission

## 🤖 AI Features

The app integrates OpenAI for several features:

- **Content Moderation**: Automatically screens posts for inappropriate content
- **Auto-tagging**: Generates relevant tags for posts
- **Question Responses**: AI tutor provides helpful responses
- **Learning Path Summaries**: Generates descriptions from resources
- **Project Feedback**: AI-powered initial feedback on submissions

## 🔗 Integrations

### Farcaster
- User authentication via Farcaster
- Profile data sync
- Cast publishing (future feature)
- Educational content discovery

### Base Blockchain
- Wallet authentication
- Micro-transaction payments
- On-chain reputation (future feature)

### Privy
- Seamless wallet connection
- Embedded wallet creation
- Multi-auth support (wallet + Farcaster)

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Manual Deployment

```bash
npm run build
npm start
```

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run linting
npm run lint

# Type checking
npm run type-check
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue on GitHub or contact the development team.

## 🔮 Roadmap

- [ ] Real-time chat in study groups
- [ ] Video call integration
- [ ] NFT certificates for completed paths
- [ ] Advanced AI tutoring
- [ ] Mobile app (React Native)
- [ ] Gamification features
- [ ] Integration with more learning platforms

---

Built with ❤️ for the Base ecosystem and educational community.
