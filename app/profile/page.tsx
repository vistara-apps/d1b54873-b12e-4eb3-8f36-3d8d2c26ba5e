'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Tag } from '@/components/ui/Tag';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Name, Identity, Avatar as OnchainAvatar } from '@coinbase/onchainkit/identity';
import { Settings2, Award, BookOpen, Users, TrendingUp } from 'lucide-react';

export default function ProfilePage() {
  const [user] = useState({
    username: 'alex_dev',
    bio: 'Full-stack developer passionate about Web3 and continuous learning',
    learningInterests: ['React', 'Blockchain', 'TypeScript', 'DeFi', 'Smart Contracts'],
    avatar: '👨‍💻',
    joinedDate: '2024-01-01',
    stats: {
      pathsCompleted: 12,
      postsCreated: 28,
      projectsSubmitted: 5,
      groupsJoined: 3,
      reputation: 1250
    }
  });

  const achievements = [
    { id: 1, title: 'First Steps', description: 'Completed your first learning path', icon: '🎯', earned: true },
    { id: 2, title: 'Community Helper', description: 'Answered 10 questions', icon: '🤝', earned: true },
    { id: 3, title: 'Project Master', description: 'Submitted 5 projects', icon: '🏆', earned: true },
    { id: 4, title: 'Mentor', description: 'Helped 25 community members', icon: '👨‍🏫', earned: false },
    { id: 5, title: 'Expert', description: 'Reached 2000 reputation points', icon: '⭐', earned: false },
  ];

  const recentActivity = [
    { id: 1, type: 'completed', title: 'Completed "Advanced React Patterns"', date: '2 days ago' },
    { id: 2, type: 'posted', title: 'Asked about state management best practices', date: '3 days ago' },
    { id: 3, type: 'joined', title: 'Joined "Web3 Builders" study group', date: '1 week ago' },
    { id: 4, type: 'submitted', title: 'Submitted "DeFi Dashboard" project', date: '1 week ago' },
  ];

  const activityIcons = {
    completed: BookOpen,
    posted: TrendingUp,
    joined: Users,
    submitted: Award,
  };

  return (
    <AppShell>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text-primary">Profile</h1>
          <Button
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <Settings2 className="w-4 h-4" />
            Settings
          </Button>
        </div>

        {/* Profile Card */}
        <Card className="p-6">
          <div className="flex items-start gap-4 mb-6">
            <Avatar 
              fallback={user.avatar}
              size="lg"
            />
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-xl font-bold text-text-primary">
                  {user.username}
                </h2>
                <div className="flex items-center gap-1 text-sm text-yellow-400">
                  <Award className="w-4 h-4" />
                  <span>{user.stats.reputation}</span>
                </div>
              </div>
              <p className="text-text-secondary mb-4 leading-relaxed">
                {user.bio}
              </p>
              <div className="flex flex-wrap gap-2">
                {user.learningInterests.map((interest) => (
                  <Tag key={interest} variant="outline">
                    {interest}
                  </Tag>
                ))}
              </div>
            </div>
          </div>

          {/* Wallet Connection */}
          <div className="border-t border-gray-700/50 pt-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">
              Wallet Connection
            </h3>
            <Wallet>
              <ConnectWallet>
                <Identity>
                  <OnchainAvatar />
                  <Name />
                </Identity>
              </ConnectWallet>
            </Wallet>
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 text-center">
            <BookOpen className="w-6 h-6 mx-auto mb-2 text-blue-400" />
            <div className="text-2xl font-bold text-text-primary mb-1">
              {user.stats.pathsCompleted}
            </div>
            <div className="text-sm text-text-secondary">
              Paths Completed
            </div>
          </Card>

          <Card className="p-4 text-center">
            <TrendingUp className="w-6 h-6 mx-auto mb-2 text-green-400" />
            <div className="text-2xl font-bold text-text-primary mb-1">
              {user.stats.postsCreated}
            </div>
            <div className="text-sm text-text-secondary">
              Posts Created
            </div>
          </Card>

          <Card className="p-4 text-center">
            <Award className="w-6 h-6 mx-auto mb-2 text-purple-400" />
            <div className="text-2xl font-bold text-text-primary mb-1">
              {user.stats.projectsSubmitted}
            </div>
            <div className="text-sm text-text-secondary">
              Projects Submitted
            </div>
          </Card>

          <Card className="p-4 text-center">
            <Users className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
            <div className="text-2xl font-bold text-text-primary mb-1">
              {user.stats.groupsJoined}
            </div>
            <div className="text-sm text-text-secondary">
              Groups Joined
            </div>
          </Card>
        </div>

        {/* Achievements */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary">
            Achievements
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {achievements.map((achievement) => (
              <Card 
                key={achievement.id} 
                className={`p-4 ${achievement.earned ? 'bg-primary/10 border-primary/30' : 'opacity-60'}`}
              >
                <div className="flex items-center gap-3">
                  <div className="text-2xl">
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-text-primary">
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {achievement.description}
                    </p>
                  </div>
                  {achievement.earned && (
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-sm">✓</span>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Recent Activity */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary">
            Recent Activity
          </h2>
          <div className="space-y-3">
            {recentActivity.map((activity) => {
              const Icon = activityIcons[activity.type as keyof typeof activityIcons];
              return (
                <Card key={activity.id} className="p-4">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-primary" />
                    <div className="flex-1">
                      <p className="text-text-primary">
                        {activity.title}
                      </p>
                      <p className="text-sm text-text-secondary">
                        {activity.date}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
