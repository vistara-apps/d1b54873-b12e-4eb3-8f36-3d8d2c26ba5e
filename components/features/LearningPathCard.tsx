'use client';

import { Card } from '@/components/ui/Card';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { Clock, Users, BookOpen } from 'lucide-react';
import { type LearningPath } from '@/lib/types';

interface LearningPathCardProps {
  path: LearningPath;
  onEnroll?: (pathId: string) => void;
}

export function LearningPathCard({ path, onEnroll }: LearningPathCardProps) {
  const difficultyColors = {
    beginner: 'bg-green-500/20 text-green-400',
    intermediate: 'bg-yellow-500/20 text-yellow-400',
    advanced: 'bg-red-500/20 text-red-400'
  };

  return (
    <Card 
      padding="lg" 
      hover 
      interactive
      className="group"
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors duration-200">
              {path.title}
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed text-balance">
              {path.description}
            </p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <Tag variant="outline">{path.skill}</Tag>
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 ${difficultyColors[path.difficulty]}`}>
            {path.difficulty}
          </span>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-sm text-text-secondary">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{path.estimatedTime}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{path.enrolledCount.toLocaleString()} enrolled</span>
          </div>
          <div className="flex items-center gap-1">
            <BookOpen className="w-4 h-4" />
            <span>{path.resources.length} resources</span>
          </div>
        </div>

        {/* Action */}
        <Button 
          variant="primary" 
          size="md"
          onClick={() => onEnroll?.(path.pathId)}
          fullWidth
          className="group-hover:shadow-button-hover transition-all duration-200"
        >
          Start Learning
        </Button>
      </div>
    </Card>
  );
}
