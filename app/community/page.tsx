'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { PostCard } from '@/components/features/PostCard';
import { ProjectSubmissionCard } from '@/components/features/ProjectSubmissionCard';
import { Plus, Filter, TrendingUp } from 'lucide-react';
import { mockPosts, mockProjectSubmissions } from '@/lib/mock-data';
import { type Post, type ProjectSubmission } from '@/lib/types';

export default function CommunityPage() {
  const [activeTab, setActiveTab] = useState<'discussions' | 'projects'>('discussions');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [projects, setProjects] = useState<ProjectSubmission[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostType, setNewPostType] = useState<'question' | 'discussion' | 'resource'>('discussion');

  useEffect(() => {
    setPosts(mockPosts);
    setProjects(mockProjectSubmissions);
  }, []);

  const handleCreatePost = () => {
    if (!newPostContent.trim()) return;

    const newPost: Post = {
      postId: Date.now().toString(),
      authorId: '1',
      author: {
        userId: '1',
        username: 'You',
        bio: '',
        learningInterests: [],
        avatar: '👤'
      },
      content: newPostContent,
      type: newPostType,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: [],
      tags: [],
      isLiked: false
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setShowCreatePost(false);
  };

  const handleLikePost = (postId: string) => {
    setPosts(posts => 
      posts.map(post => 
        post.postId === postId 
          ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
          : post
      )
    );
  };

  const tabs = [
    { id: 'discussions', label: 'Discussions', count: posts.length },
    { id: 'projects', label: 'Projects', count: projects.length },
  ];

  return (
    <AppShell>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Community</h1>
            <p className="text-text-secondary">Connect, learn, and grow together</p>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => setShowCreatePost(true)}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create
          </Button>
        </div>

        {/* Create Post Modal */}
        {showCreatePost && (
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-text-primary">Create Post</h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowCreatePost(false)}
              >
                Cancel
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Post Type
                </label>
                <div className="flex gap-2">
                  {[
                    { value: 'discussion', label: 'Discussion' },
                    { value: 'question', label: 'Question' },
                    { value: 'resource', label: 'Resource' },
                  ].map((type) => (
                    <Button
                      key={type.value}
                      variant={newPostType === type.value ? 'primary' : 'outline'}
                      size="sm"
                      onClick={() => setNewPostType(type.value as any)}
                    >
                      {type.label}
                    </Button>
                  ))}
                </div>
              </div>

              <Textarea
                placeholder="What would you like to share with the community?"
                value={newPostContent}
                onChange={setNewPostContent}
                rows={4}
              />

              <Button
                variant="primary"
                onClick={handleCreatePost}
                disabled={!newPostContent.trim()}
                className="w-full"
              >
                Post to Community
              </Button>
            </div>
          </Card>
        )}

        {/* Tabs */}
        <div className="flex items-center gap-1 bg-surface rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <span>{tab.label}</span>
              <span className="bg-gray-600 text-white text-xs px-2 py-1 rounded-full">
                {tab.count}
              </span>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Trending
          </Button>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {activeTab === 'discussions' && (
            <>
              {posts.map((post) => (
                <PostCard
                  key={post.postId}
                  post={post}
                  onLike={handleLikePost}
                  onComment={(postId) => console.log('Comment on:', postId)}
                  onShare={(postId) => console.log('Share:', postId)}
                />
              ))}
            </>
          )}

          {activeTab === 'projects' && (
            <>
              {projects.map((project) => (
                <ProjectSubmissionCard
                  key={project.submissionId}
                  submission={project}
                  onReview={(submissionId) => console.log('Review:', submissionId)}
                  onViewProject={(url) => window.open(url, '_blank')}
                />
              ))}
            </>
          )}
        </div>

        {/* Empty State */}
        {((activeTab === 'discussions' && posts.length === 0) || 
          (activeTab === 'projects' && projects.length === 0)) && (
          <Card className="p-8 text-center">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              No {activeTab} yet
            </h3>
            <p className="text-text-secondary mb-4">
              Be the first to start a conversation or share your project!
            </p>
            <Button
              variant="primary"
              onClick={() => setShowCreatePost(true)}
            >
              Create First Post
            </Button>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
