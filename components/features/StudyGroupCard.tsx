'use client';

import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { Calendar, Users } from 'lucide-react';
import { type StudyGroup } from '@/lib/types';

interface StudyGroupCardProps {
  group: StudyGroup;
  onJoin?: (groupId: string) => void;
  onLeave?: (groupId: string) => void;
}

export function StudyGroupCard({ group, onJoin, onLeave }: StudyGroupCardProps) {
  return (
    <Card className="p-6">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              {group.name}
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              {group.description}
            </p>
          </div>
        </div>

        {/* Skill Tag */}
        <div className="flex flex-wrap gap-2">
          <Tag variant="outline">{group.skill}</Tag>
        </div>

        {/* Schedule & Members */}
        <div className="space-y-2 text-sm text-text-secondary">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{group.schedule}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{group.members.length}/{group.maxMembers} members</span>
          </div>
        </div>

        {/* Member Avatars */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-text-secondary">Members:</span>
          <div className="flex -space-x-2">
            {group.members.slice(0, 4).map((member) => (
              <Avatar
                key={member.userId}
                fallback={member.avatar || member.username[0].toUpperCase()}
                size="sm"
                className="border-2 border-bg"
              />
            ))}
            {group.members.length > 4 && (
              <div className="w-8 h-8 rounded-full bg-surface border-2 border-bg flex items-center justify-center text-xs text-text-secondary">
                +{group.members.length - 4}
              </div>
            )}
          </div>
        </div>

        {/* Action */}
        <div className="pt-2">
          {group.isJoined ? (
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => onLeave?.(group.groupId)}
              className="w-full"
            >
              Leave Group
            </Button>
          ) : (
            <Button 
              variant="primary" 
              size="sm"
              onClick={() => onJoin?.(group.groupId)}
              className="w-full"
              disabled={group.members.length >= group.maxMembers}
            >
              {group.members.length >= group.maxMembers ? 'Group Full' : 'Join Group'}
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
