'use client';

import { useState } from 'react';
import { Home, MessageSquare, Users, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}

const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home, href: '/' },
  { id: 'community', label: 'Community', icon: MessageSquare, href: '/community' },
  { id: 'groups', label: 'Groups', icon: Users, href: '/groups' },
  { id: 'profile', label: 'Profile', icon: User, href: '/profile' },
];

export function BottomNavigation() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-sm border-t border-gray-700/50 px-4 py-2">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                'flex flex-col items-center justify-center py-2 px-3 rounded-lg transition-all duration-200',
                isActive 
                  ? 'text-primary bg-primary/10' 
                  : 'text-text-secondary hover:text-text-primary'
              )}
            >
              <Icon className={cn(
                'w-5 h-5 mb-1',
                isActive && 'text-primary'
              )} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
