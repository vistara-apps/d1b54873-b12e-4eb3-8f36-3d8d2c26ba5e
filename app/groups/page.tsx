'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { StudyGroupCard } from '@/components/features/StudyGroupCard';
import { Search, Plus, Filter } from 'lucide-react';
import { mockStudyGroups } from '@/lib/mock-data';
import { type StudyGroup } from '@/lib/types';

export default function GroupsPage() {
  const [groups, setGroups] = useState<StudyGroup[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('all');

  useEffect(() => {
    setGroups(mockStudyGroups);
  }, []);

  const handleJoinGroup = (groupId: string) => {
    setGroups(groups => 
      groups.map(group => 
        group.groupId === groupId 
          ? { ...group, isJoined: true, members: [...group.members] }
          : group
      )
    );
  };

  const handleLeaveGroup = (groupId: string) => {
    setGroups(groups => 
      groups.map(group => 
        group.groupId === groupId 
          ? { ...group, isJoined: false }
          : group
      )
    );
  };

  const skills = ['all', ...Array.from(new Set(groups.map(g => g.skill)))];
  
  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSkill = selectedSkill === 'all' || group.skill === selectedSkill;
    return matchesSearch && matchesSkill;
  });

  const myGroups = groups.filter(g => g.isJoined);
  const availableGroups = filteredGroups.filter(g => !g.isJoined);

  return (
    <AppShell>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Study Groups</h1>
            <p className="text-text-secondary">Find your learning community</p>
          </div>
          <Button
            variant="primary"
            size="sm"
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Create Group
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <Input
              type="search"
              placeholder="Search study groups..."
              value={searchQuery}
              onChange={setSearchQuery}
              className="pl-10"
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <Button variant="outline" size="sm" className="flex items-center gap-2 whitespace-nowrap">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
            {skills.map((skill) => (
              <Button
                key={skill}
                variant={selectedSkill === skill ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedSkill(skill)}
                className="whitespace-nowrap"
              >
                {skill === 'all' ? 'All Skills' : skill}
              </Button>
            ))}
          </div>
        </div>

        {/* My Groups */}
        {myGroups.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-text-primary">
              My Groups ({myGroups.length})
            </h2>
            <div className="space-y-4">
              {myGroups.map((group) => (
                <StudyGroupCard
                  key={group.groupId}
                  group={group}
                  onJoin={handleJoinGroup}
                  onLeave={handleLeaveGroup}
                />
              ))}
            </div>
          </section>
        )}

        {/* Available Groups */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary">
            Available Groups ({availableGroups.length})
          </h2>
          
          {availableGroups.length > 0 ? (
            <div className="space-y-4">
              {availableGroups.map((group) => (
                <StudyGroupCard
                  key={group.groupId}
                  group={group}
                  onJoin={handleJoinGroup}
                  onLeave={handleLeaveGroup}
                />
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                No groups found
              </h3>
              <p className="text-text-secondary mb-4">
                Try adjusting your search or create a new study group!
              </p>
              <Button variant="primary">
                Create New Group
              </Button>
            </Card>
          )}
        </section>

        {/* Quick Stats */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">
            Study Group Stats
          </h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary mb-1">
                {groups.length}
              </div>
              <div className="text-sm text-text-secondary">
                Total Groups
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-accent mb-1">
                {groups.reduce((acc, g) => acc + g.members.length, 0)}
              </div>
              <div className="text-sm text-text-secondary">
                Active Members
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
