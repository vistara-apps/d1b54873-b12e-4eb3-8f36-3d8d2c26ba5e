'use client';

import { useEffect, useState } from 'react';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { LearningPathCard } from '@/components/features/LearningPathCard';
import { PostCard } from '@/components/features/PostCard';
import { Search, BookOpen, Users, MessageSquare, Award } from 'lucide-react';
import { mockLearningPaths, mockPosts } from '@/lib/mock-data';
import { type LearningPath, type Post } from '@/lib/types';

export default function HomePage() {
  const { setFrameReady } = useMiniKit();
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredPaths, setFeaturedPaths] = useState<LearningPath[]>([]);
  const [recentPosts, setRecentPosts] = useState<Post[]>([]);

  useEffect(() => {
    setFrameReady();
    
    // Load featured learning paths (top 3)
    setFeaturedPaths(mockLearningPaths.slice(0, 3));
    
    // Load recent posts
    setRecentPosts(mockPosts.slice(0, 3));
  }, [setFrameReady]);

  const handleEnrollPath = (pathId: string) => {
    console.log('Enrolling in path:', pathId);
    // TODO: Implement enrollment logic
  };

  const handleLikePost = (postId: string) => {
    setRecentPosts(posts => 
      posts.map(post => 
        post.postId === postId 
          ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
          : post
      )
    );
  };

  const stats = [
    { label: 'Learning Paths', value: '50+', icon: BookOpen, color: 'text-blue-400' },
    { label: 'Active Learners', value: '2.5K', icon: Users, color: 'text-green-400' },
    { label: 'Discussions', value: '1.2K', icon: MessageSquare, color: 'text-purple-400' },
    { label: 'Projects', value: '800+', icon: Award, color: 'text-yellow-400' },
  ];

  return (
    <AppShell>
      <div className="px-4 py-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">💜</span>
            </div>
            <h1 className="text-3xl font-bold gradient-text">EduVibe</h1>
          </div>
          
          <p className="text-text-secondary max-w-sm mx-auto leading-relaxed">
            Community-driven learning and collaboration. 
            Learn, share ideas, and grow together with expert guidance and peer support.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-primary/20 text-primary px-3 py-1 rounded-full">Play and Earn</span>
            <span className="bg-accent/20 text-accent px-3 py-1 rounded-full">Communities</span>
            <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full">Tutorials</span>
            <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">Share</span>
          </div>
        </div>

        {/* Search */}
        <Input
          type="search"
          placeholder="Search learning paths, topics, or ask questions..."
          value={searchQuery}
          onChange={setSearchQuery}
          leftIcon={<Search className="w-5 h-5" />}
          size="lg"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card 
                key={stat.label} 
                padding="md" 
                hover 
                className="text-center group"
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 transition-colors duration-200 ${stat.color} group-hover:scale-110`} />
                <div className="text-2xl font-bold text-text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-text-secondary">
                  {stat.label}
                </div>
              </Card>
            );
          })}
        </div>

        {/* Featured Learning Paths */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">
              Featured Learning Paths
            </h2>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </div>
          
          <div className="space-y-4">
            {featuredPaths.map((path) => (
              <LearningPathCard
                key={path.pathId}
                path={path}
                onEnroll={handleEnrollPath}
              />
            ))}
          </div>
        </section>

        {/* Recent Community Activity */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-text-primary">
              Recent Community Activity
            </h2>
            <Button variant="outline" size="sm">
              Join Discussion
            </Button>
          </div>
          
          <div className="space-y-4">
            {recentPosts.map((post) => (
              <PostCard
                key={post.postId}
                post={post}
                onLike={handleLikePost}
                onComment={(postId) => console.log('Comment on:', postId)}
                onShare={(postId) => console.log('Share:', postId)}
              />
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary">
            Quick Actions
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <Button 
              variant="primary" 
              className="h-16 flex-col gap-2"
              leftIcon={<MessageSquare className="w-5 h-5" />}
            >
              <span className="text-sm">Ask Question</span>
            </Button>
            
            <Button 
              variant="secondary" 
              className="h-16 flex-col gap-2"
              leftIcon={<Award className="w-5 h-5" />}
            >
              <span className="text-sm">Submit Project</span>
            </Button>
          </div>
        </section>
      </div>
    </AppShell>
  );
}
