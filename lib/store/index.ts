import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, LearningPath, Post, StudyGroup, ProjectSubmission } from '../types';

interface AppState {
  // User state
  currentUser: User | null;
  isAuthenticated: boolean;
  
  // Learning paths
  learningPaths: LearningPath[];
  enrolledPaths: string[];
  
  // Posts and community
  posts: Post[];
  likedPosts: string[];
  
  // Study groups
  studyGroups: StudyGroup[];
  joinedGroups: string[];
  
  // Project submissions
  projectSubmissions: ProjectSubmission[];
  
  // UI state
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setCurrentUser: (user: User | null) => void;
  setAuthenticated: (authenticated: boolean) => void;
  setLearningPaths: (paths: LearningPath[]) => void;
  enrollInPath: (pathId: string) => void;
  unenrollFromPath: (pathId: string) => void;
  setPosts: (posts: Post[]) => void;
  addPost: (post: Post) => void;
  likePost: (postId: string) => void;
  unlikePost: (postId: string) => void;
  setStudyGroups: (groups: StudyGroup[]) => void;
  joinStudyGroup: (groupId: string) => void;
  leaveStudyGroup: (groupId: string) => void;
  setProjectSubmissions: (submissions: ProjectSubmission[]) => void;
  addProjectSubmission: (submission: ProjectSubmission) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      currentUser: null,
      isAuthenticated: false,
      learningPaths: [],
      enrolledPaths: [],
      posts: [],
      likedPosts: [],
      studyGroups: [],
      joinedGroups: [],
      projectSubmissions: [],
      isLoading: false,
      error: null,

      // Actions
      setCurrentUser: (user) => set({ currentUser: user }),
      
      setAuthenticated: (authenticated) => set({ isAuthenticated: authenticated }),
      
      setLearningPaths: (paths) => set({ learningPaths: paths }),
      
      enrollInPath: (pathId) => {
        const { enrolledPaths } = get();
        if (!enrolledPaths.includes(pathId)) {
          set({ enrolledPaths: [...enrolledPaths, pathId] });
        }
      },
      
      unenrollFromPath: (pathId) => {
        const { enrolledPaths } = get();
        set({ enrolledPaths: enrolledPaths.filter(id => id !== pathId) });
      },
      
      setPosts: (posts) => set({ posts }),
      
      addPost: (post) => {
        const { posts } = get();
        set({ posts: [post, ...posts] });
      },
      
      likePost: (postId) => {
        const { likedPosts, posts } = get();
        if (!likedPosts.includes(postId)) {
          set({ 
            likedPosts: [...likedPosts, postId],
            posts: posts.map(post => 
              post.postId === postId 
                ? { ...post, likes: post.likes + 1, isLiked: true }
                : post
            )
          });
        }
      },
      
      unlikePost: (postId) => {
        const { likedPosts, posts } = get();
        set({ 
          likedPosts: likedPosts.filter(id => id !== postId),
          posts: posts.map(post => 
            post.postId === postId 
              ? { ...post, likes: Math.max(0, post.likes - 1), isLiked: false }
              : post
          )
        });
      },
      
      setStudyGroups: (groups) => set({ studyGroups: groups }),
      
      joinStudyGroup: (groupId) => {
        const { joinedGroups, currentUser } = get();
        if (!joinedGroups.includes(groupId) && currentUser) {
          set({ 
            joinedGroups: [...joinedGroups, groupId],
            studyGroups: get().studyGroups.map(group => 
              group.groupId === groupId 
                ? { ...group, members: [...group.members, currentUser], isJoined: true }
                : group
            )
          });
        }
      },
      
      leaveStudyGroup: (groupId) => {
        const { joinedGroups, currentUser } = get();
        set({ 
          joinedGroups: joinedGroups.filter(id => id !== groupId),
          studyGroups: get().studyGroups.map(group => 
            group.groupId === groupId 
              ? { 
                  ...group, 
                  members: group.members.filter(member => member.userId !== currentUser?.userId),
                  isJoined: false
                }
              : group
          )
        });
      },
      
      setProjectSubmissions: (submissions) => set({ projectSubmissions: submissions }),
      
      addProjectSubmission: (submission) => {
        const { projectSubmissions } = get();
        set({ projectSubmissions: [submission, ...projectSubmissions] });
      },
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      setError: (error) => set({ error }),
      
      clearError: () => set({ error: null }),
    }),
    {
      name: 'eduvibe-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        enrolledPaths: state.enrolledPaths,
        likedPosts: state.likedPosts,
        joinedGroups: state.joinedGroups,
      }),
    }
  )
);

// Selectors for computed values
export const useIsEnrolledInPath = (pathId: string) => {
  return useAppStore(state => state.enrolledPaths.includes(pathId));
};

export const useIsPostLiked = (postId: string) => {
  return useAppStore(state => state.likedPosts.includes(postId));
};

export const useIsJoinedToGroup = (groupId: string) => {
  return useAppStore(state => state.joinedGroups.includes(groupId));
};

export const useUserStats = () => {
  return useAppStore(state => ({
    enrolledPathsCount: state.enrolledPaths.length,
    likedPostsCount: state.likedPosts.length,
    joinedGroupsCount: state.joinedGroups.length,
    submissionsCount: state.projectSubmissions.filter(
      sub => sub.userId === state.currentUser?.userId
    ).length,
  }));
};
