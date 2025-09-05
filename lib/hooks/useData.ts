'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAppStore } from '../store';
import { toast } from 'react-hot-toast';
import { LearningPath, Post, StudyGroup, ProjectSubmission } from '../types';

// Learning Paths
export function useLearningPaths(limit?: number) {
  return useQuery({
    queryKey: ['learning-paths', limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      
      const response = await fetch(`/api/learning-paths?${params}`);
      if (!response.ok) throw new Error('Failed to fetch learning paths');
      
      const data = await response.json();
      return data.paths as LearningPath[];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useCreateLearningPath() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (pathData: Omit<LearningPath, 'pathId' | 'enrolledCount'>) => {
      const response = await fetch('/api/learning-paths', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pathData),
      });
      
      if (!response.ok) throw new Error('Failed to create learning path');
      
      const data = await response.json();
      return data.path as LearningPath;
    },
    onSuccess: (newPath) => {
      queryClient.invalidateQueries({ queryKey: ['learning-paths'] });
      toast.success('Learning path created successfully!');
    },
    onError: (error) => {
      toast.error('Failed to create learning path');
      console.error('Create learning path error:', error);
    },
  });
}

// Posts
export function usePosts(limit?: number, type?: string) {
  return useQuery({
    queryKey: ['posts', limit, type],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      if (type) params.append('type', type);
      
      const response = await fetch(`/api/posts?${params}`);
      if (!response.ok) throw new Error('Failed to fetch posts');
      
      const data = await response.json();
      return data.posts as Post[];
    },
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();
  const { addPost } = useAppStore();
  
  return useMutation({
    mutationFn: async (postData: { authorId: string; content: string; type: string; tags?: string[] }) => {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create post');
      }
      
      const data = await response.json();
      return data.post as Post;
    },
    onSuccess: (newPost) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      addPost(newPost);
      toast.success('Post created successfully!');
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to create post');
      console.error('Create post error:', error);
    },
  });
}

export function useLikePost() {
  const queryClient = useQueryClient();
  const { likePost, unlikePost } = useAppStore();
  
  return useMutation({
    mutationFn: async ({ postId, userId, isLiked }: { postId: string; userId: string; isLiked: boolean }) => {
      const response = await fetch(`/api/posts/${postId}/like`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, isLiked }),
      });
      
      if (!response.ok) throw new Error('Failed to like/unlike post');
      
      return { postId, isLiked: !isLiked };
    },
    onMutate: async ({ postId, isLiked }) => {
      // Optimistic update
      if (isLiked) {
        unlikePost(postId);
      } else {
        likePost(postId);
      }
    },
    onError: (error, { postId, isLiked }) => {
      // Revert optimistic update
      if (isLiked) {
        likePost(postId);
      } else {
        unlikePost(postId);
      }
      toast.error('Failed to update like status');
      console.error('Like post error:', error);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}

// Study Groups
export function useStudyGroups(limit?: number) {
  return useQuery({
    queryKey: ['study-groups', limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      
      const response = await fetch(`/api/study-groups?${params}`);
      if (!response.ok) throw new Error('Failed to fetch study groups');
      
      const data = await response.json();
      return data.groups as StudyGroup[];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useJoinStudyGroup() {
  const queryClient = useQueryClient();
  const { joinStudyGroup, leaveStudyGroup } = useAppStore();
  
  return useMutation({
    mutationFn: async ({ groupId, userId, isJoined }: { groupId: string; userId: string; isJoined: boolean }) => {
      const response = await fetch(`/api/study-groups/${groupId}/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, action: isJoined ? 'leave' : 'join' }),
      });
      
      if (!response.ok) throw new Error('Failed to join/leave study group');
      
      return { groupId, isJoined: !isJoined };
    },
    onMutate: async ({ groupId, isJoined }) => {
      // Optimistic update
      if (isJoined) {
        leaveStudyGroup(groupId);
      } else {
        joinStudyGroup(groupId);
      }
    },
    onSuccess: (_, { isJoined }) => {
      toast.success(isJoined ? 'Left study group' : 'Joined study group!');
    },
    onError: (error, { groupId, isJoined }) => {
      // Revert optimistic update
      if (isJoined) {
        joinStudyGroup(groupId);
      } else {
        leaveStudyGroup(groupId);
      }
      toast.error('Failed to update group membership');
      console.error('Join study group error:', error);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['study-groups'] });
    },
  });
}

// Project Submissions
export function useProjectSubmissions(limit?: number) {
  return useQuery({
    queryKey: ['project-submissions', limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      
      const response = await fetch(`/api/project-submissions?${params}`);
      if (!response.ok) throw new Error('Failed to fetch project submissions');
      
      const data = await response.json();
      return data.submissions as ProjectSubmission[];
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useCreateProjectSubmission() {
  const queryClient = useQueryClient();
  const { addProjectSubmission } = useAppStore();
  
  return useMutation({
    mutationFn: async (submissionData: { userId: string; title: string; description: string; submissionUrl: string }) => {
      const response = await fetch('/api/project-submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submissionData),
      });
      
      if (!response.ok) throw new Error('Failed to create project submission');
      
      const data = await response.json();
      return data.submission as ProjectSubmission;
    },
    onSuccess: (newSubmission) => {
      queryClient.invalidateQueries({ queryKey: ['project-submissions'] });
      addProjectSubmission(newSubmission);
      toast.success('Project submitted successfully!');
    },
    onError: (error) => {
      toast.error('Failed to submit project');
      console.error('Create project submission error:', error);
    },
  });
}

// AI-powered features
export function useAIQuestionResponse() {
  return useMutation({
    mutationFn: async ({ question, context }: { question: string; context?: string }) => {
      const response = await fetch('/api/ai/question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, context }),
      });
      
      if (!response.ok) throw new Error('Failed to get AI response');
      
      const data = await response.json();
      return data.response as string;
    },
    onError: (error) => {
      toast.error('Failed to get AI response');
      console.error('AI question error:', error);
    },
  });
}

// Farcaster integration
export function useFarcasterCasts(limit?: number) {
  return useQuery({
    queryKey: ['farcaster-casts', limit],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (limit) params.append('limit', limit.toString());
      
      const response = await fetch(`/api/farcaster/casts?${params}`);
      if (!response.ok) throw new Error('Failed to fetch Farcaster casts');
      
      const data = await response.json();
      return data.casts;
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
    enabled: false, // Only fetch when explicitly requested
  });
}
