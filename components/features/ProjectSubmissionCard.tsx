'use client';

import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { ExternalLink, Star } from 'lucide-react';
import { type ProjectSubmission } from '@/lib/types';
import { formatTimeAgo } from '@/lib/utils';

interface ProjectSubmissionCardProps {
  submission: ProjectSubmission;
  onReview?: (submissionId: string) => void;
  onViewProject?: (url: string) => void;
}

export function ProjectSubmissionCard({ 
  submission, 
  onReview, 
  onViewProject 
}: ProjectSubmissionCardProps) {
  const statusColors = {
    pending: 'bg-yellow-500/20 text-yellow-400',
    reviewed: 'bg-green-500/20 text-green-400',
    featured: 'bg-purple-500/20 text-purple-400'
  };

  const statusLabels = {
    pending: 'Pending Review',
    reviewed: 'Reviewed',
    featured: 'Featured'
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <Avatar 
            fallback={submission.user.avatar || submission.user.username[0].toUpperCase()}
            size="md"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h4 className="font-semibold text-text-primary">
                {submission.user.username}
              </h4>
              <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${statusColors[submission.status]}`}>
                {statusLabels[submission.status]}
              </span>
            </div>
            <p className="text-sm text-text-secondary">
              {formatTimeAgo(submission.createdAt)}
            </p>
          </div>
        </div>

        {/* Project Details */}
        <div>
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            {submission.title}
          </h3>
          <p className="text-text-secondary leading-relaxed">
            {submission.description}
          </p>
        </div>

        {/* Feedback Summary */}
        {submission.feedback.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Star className="w-4 h-4 text-yellow-400" />
            <span>{submission.feedback.length} reviews</span>
            <span>•</span>
            <span>
              {(submission.feedback.reduce((acc, f) => acc + f.rating, 0) / submission.feedback.length).toFixed(1)} avg rating
            </span>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewProject?.(submission.submissionUrl)}
            className="flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            View Project
          </Button>
          
          {submission.status === 'pending' && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onReview?.(submission.submissionId)}
            >
              Provide Review
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
