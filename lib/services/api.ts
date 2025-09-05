import { supabase } from '../supabase';
import { User, LearningPath, Post, ProjectSubmission, StudyGroup, Comment, Feedback } from '../types';

// User API
export const userApi = {
  async getUser(userId: string): Promise<User | null> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data ? {
      userId: data.id,
      username: data.username,
      bio: data.bio,
      learningInterests: data.learning_interests,
      farcasterId: data.farcaster_id,
      avatar: data.avatar
    } : null;
  },

  async createUser(user: Omit<User, 'userId'>): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .insert({
        username: user.username,
        bio: user.bio,
        learning_interests: user.learningInterests,
        farcaster_id: user.farcasterId,
        avatar: user.avatar
      })
      .select()
      .single();
    
    if (error) throw error;
    return {
      userId: data.id,
      username: data.username,
      bio: data.bio,
      learningInterests: data.learning_interests,
      farcasterId: data.farcaster_id,
      avatar: data.avatar
    };
  },

  async updateUser(userId: string, updates: Partial<User>): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .update({
        username: updates.username,
        bio: updates.bio,
        learning_interests: updates.learningInterests,
        farcaster_id: updates.farcasterId,
        avatar: updates.avatar,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return {
      userId: data.id,
      username: data.username,
      bio: data.bio,
      learningInterests: data.learning_interests,
      farcasterId: data.farcaster_id,
      avatar: data.avatar
    };
  }
};

// Learning Path API
export const learningPathApi = {
  async getLearningPaths(limit?: number): Promise<LearningPath[]> {
    let query = supabase
      .from('learning_paths')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (limit) {
      query = query.limit(limit);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    
    return data.map(path => ({
      pathId: path.id,
      title: path.title,
      description: path.description,
      skill: path.skill,
      resources: path.resources,
      difficulty: path.difficulty,
      estimatedTime: path.estimated_time,
      enrolledCount: path.enrolled_count
    }));
  },

  async getLearningPath(pathId: string): Promise<LearningPath | null> {
    const { data, error } = await supabase
      .from('learning_paths')
      .select('*')
      .eq('id', pathId)
      .single();
    
    if (error) throw error;
    return data ? {
      pathId: data.id,
      title: data.title,
      description: data.description,
      skill: data.skill,
      resources: data.resources,
      difficulty: data.difficulty,
      estimatedTime: data.estimated_time,
      enrolledCount: data.enrolled_count
    } : null;
  },

  async createLearningPath(path: Omit<LearningPath, 'pathId' | 'enrolledCount'>): Promise<LearningPath> {
    const { data, error } = await supabase
      .from('learning_paths')
      .insert({
        title: path.title,
        description: path.description,
        skill: path.skill,
        resources: path.resources,
        difficulty: path.difficulty,
        estimated_time: path.estimatedTime
      })
      .select()
      .single();
    
    if (error) throw error;
    return {
      pathId: data.id,
      title: data.title,
      description: data.description,
      skill: data.skill,
      resources: data.resources,
      difficulty: data.difficulty,
      estimatedTime: data.estimated_time,
      enrolledCount: data.enrolled_count
    };
  }
};

// Posts API
export const postsApi = {
  async getPosts(limit?: number): Promise<Post[]> {
    let query = supabase
      .from('posts')
      .select(`
        *,
        author:users(id, username, avatar),
        comments(
          id,
          content,
          likes,
          created_at,
          author:users(id, username, avatar)
        )
      `)
      .order('created_at', { ascending: false });
    
    if (limit) {
      query = query.limit(limit);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    
    return data.map(post => ({
      postId: post.id,
      authorId: post.author_id,
      author: {
        userId: post.author.id,
        username: post.author.username,
        avatar: post.author.avatar,
        bio: '',
        learningInterests: []
      },
      content: post.content,
      type: post.type,
      createdAt: post.created_at,
      likes: post.likes,
      tags: post.tags,
      comments: post.comments.map((comment: any) => ({
        id: comment.id,
        authorId: comment.author.id,
        author: {
          userId: comment.author.id,
          username: comment.author.username,
          avatar: comment.author.avatar,
          bio: '',
          learningInterests: []
        },
        content: comment.content,
        createdAt: comment.created_at,
        likes: comment.likes
      }))
    }));
  },

  async createPost(post: Omit<Post, 'postId' | 'createdAt' | 'likes' | 'comments' | 'author'>): Promise<Post> {
    const { data, error } = await supabase
      .from('posts')
      .insert({
        author_id: post.authorId,
        content: post.content,
        type: post.type,
        tags: post.tags
      })
      .select(`
        *,
        author:users(id, username, avatar)
      `)
      .single();
    
    if (error) throw error;
    return {
      postId: data.id,
      authorId: data.author_id,
      author: {
        userId: data.author.id,
        username: data.author.username,
        avatar: data.author.avatar,
        bio: '',
        learningInterests: []
      },
      content: data.content,
      type: data.type,
      createdAt: data.created_at,
      likes: data.likes,
      tags: data.tags,
      comments: []
    };
  },

  async likePost(postId: string, userId: string): Promise<void> {
    // First check if user already liked the post
    const { data: existingLike } = await supabase
      .from('post_likes')
      .select('id')
      .eq('post_id', postId)
      .eq('user_id', userId)
      .single();

    if (existingLike) {
      // Unlike the post
      await supabase
        .from('post_likes')
        .delete()
        .eq('post_id', postId)
        .eq('user_id', userId);
      
      // Decrement likes count
      await supabase.rpc('decrement_post_likes', { post_id: postId });
    } else {
      // Like the post
      await supabase
        .from('post_likes')
        .insert({ post_id: postId, user_id: userId });
      
      // Increment likes count
      await supabase.rpc('increment_post_likes', { post_id: postId });
    }
  }
};

// Study Groups API
export const studyGroupsApi = {
  async getStudyGroups(limit?: number): Promise<StudyGroup[]> {
    let query = supabase
      .from('study_groups')
      .select(`
        *,
        members:study_group_members(
          user:users(id, username, avatar)
        )
      `)
      .order('created_at', { ascending: false });
    
    if (limit) {
      query = query.limit(limit);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    
    return data.map(group => ({
      groupId: group.id,
      name: group.name,
      description: group.description,
      maxMembers: group.max_members,
      schedule: group.schedule,
      skill: group.skill,
      createdAt: group.created_at,
      members: group.members.map((member: any) => ({
        userId: member.user.id,
        username: member.user.username,
        avatar: member.user.avatar,
        bio: '',
        learningInterests: []
      }))
    }));
  },

  async joinStudyGroup(groupId: string, userId: string): Promise<void> {
    const { error } = await supabase
      .from('study_group_members')
      .insert({
        group_id: groupId,
        user_id: userId
      });
    
    if (error) throw error;
  },

  async leaveStudyGroup(groupId: string, userId: string): Promise<void> {
    const { error } = await supabase
      .from('study_group_members')
      .delete()
      .eq('group_id', groupId)
      .eq('user_id', userId);
    
    if (error) throw error;
  }
};

// Project Submissions API
export const projectSubmissionsApi = {
  async getProjectSubmissions(limit?: number): Promise<ProjectSubmission[]> {
    let query = supabase
      .from('project_submissions')
      .select(`
        *,
        user:users(id, username, avatar),
        feedback(
          id,
          content,
          rating,
          created_at,
          reviewer:users(id, username, avatar)
        )
      `)
      .order('created_at', { ascending: false });
    
    if (limit) {
      query = query.limit(limit);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    
    return data.map(submission => ({
      submissionId: submission.id,
      userId: submission.user_id,
      user: {
        userId: submission.user.id,
        username: submission.user.username,
        avatar: submission.user.avatar,
        bio: '',
        learningInterests: []
      },
      title: submission.title,
      description: submission.description,
      submissionUrl: submission.submission_url,
      status: submission.status,
      createdAt: submission.created_at,
      feedback: submission.feedback.map((fb: any) => ({
        id: fb.id,
        reviewerId: fb.reviewer.id,
        reviewer: {
          userId: fb.reviewer.id,
          username: fb.reviewer.username,
          avatar: fb.reviewer.avatar,
          bio: '',
          learningInterests: []
        },
        content: fb.content,
        rating: fb.rating,
        createdAt: fb.created_at
      }))
    }));
  },

  async createProjectSubmission(submission: Omit<ProjectSubmission, 'submissionId' | 'createdAt' | 'feedback' | 'user' | 'status'>): Promise<ProjectSubmission> {
    const { data, error } = await supabase
      .from('project_submissions')
      .insert({
        user_id: submission.userId,
        title: submission.title,
        description: submission.description,
        submission_url: submission.submissionUrl
      })
      .select(`
        *,
        user:users(id, username, avatar)
      `)
      .single();
    
    if (error) throw error;
    return {
      submissionId: data.id,
      userId: data.user_id,
      user: {
        userId: data.user.id,
        username: data.user.username,
        avatar: data.user.avatar,
        bio: '',
        learningInterests: []
      },
      title: data.title,
      description: data.description,
      submissionUrl: data.submission_url,
      status: data.status,
      createdAt: data.created_at,
      feedback: []
    };
  }
};
