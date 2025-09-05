'use client';

import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { Heart, MessageCircle, Share } from 'lucide-react';
import { type Post } from '@/lib/types';
import { formatTimeAgo } from '@/lib/utils';

interface PostCardProps {
  post: Post;
  onLike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
}

export function PostCard({ post, onLike, onComment, onShare }: PostCardProps) {
  const typeColors = {
    question: 'bg-blue-500/20 text-blue-400',
    resource: 'bg-green-500/20 text-green-400',
    project_submission: 'bg-purple-500/20 text-purple-400',
    discussion: 'bg-gray-500/20 text-gray-400'
  };

  const typeLabels = {
    question: 'Question',
    resource: 'Resource',
    project_submission: 'Project',
    discussion: 'Discussion'
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Avatar 
            fallback={post.author.avatar || post.author.username[0].toUpperCase()}
            size="md"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-text-primary">
                {post.author.username}
              </h4>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${typeColors[post.type]}`}>
                {typeLabels[post.type]}
              </span>
            </div>
            <p className="text-sm text-text-secondary">
              {formatTimeAgo(post.createdAt)}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="text-text-primary leading-relaxed">
          {post.content}
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Tag key={tag} variant="outline" className="text-xs">
                {tag}
              </Tag>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-4 pt-2 border-t border-gray-700/50">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onLike?.(post.postId)}
            className={`flex items-center gap-2 ${post.isLiked ? 'text-red-400 border-red-400' : ''}`}
          >
            <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
            <span>{post.likes}</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onComment?.(post.postId)}
            className="flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{post.comments.length}</span>
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onShare?.(post.postId)}
            className="flex items-center gap-2"
          >
            <Share className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
