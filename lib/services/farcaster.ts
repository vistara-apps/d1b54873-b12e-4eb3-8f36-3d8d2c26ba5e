// Farcaster/Neynar API integration
const NEYNAR_API_KEY = process.env.NEYNAR_API_KEY;
const NEYNAR_BASE_URL = 'https://api.neynar.com/v2';

export interface FarcasterUser {
  fid: number;
  username: string;
  displayName: string;
  pfpUrl: string;
  bio: string;
  followerCount: number;
  followingCount: number;
}

export interface FarcasterCast {
  hash: string;
  author: FarcasterUser;
  text: string;
  timestamp: string;
  replies: number;
  reactions: number;
  recasts: number;
}

export const farcasterService = {
  async getUserByFid(fid: number): Promise<FarcasterUser | null> {
    try {
      const response = await fetch(`${NEYNAR_BASE_URL}/farcaster/user?fid=${fid}`, {
        headers: {
          'Authorization': `Bearer ${NEYNAR_API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const user = data.result?.user;

      if (!user) return null;

      return {
        fid: user.fid,
        username: user.username,
        displayName: user.displayName || user.username,
        pfpUrl: user.pfp?.url || '',
        bio: user.profile?.bio?.text || '',
        followerCount: user.followerCount || 0,
        followingCount: user.followingCount || 0,
      };
    } catch (error) {
      console.error('Error fetching Farcaster user:', error);
      return null;
    }
  },

  async getUserByUsername(username: string): Promise<FarcasterUser | null> {
    try {
      const response = await fetch(`${NEYNAR_BASE_URL}/farcaster/user-by-username?username=${username}`, {
        headers: {
          'Authorization': `Bearer ${NEYNAR_API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const user = data.result?.user;

      if (!user) return null;

      return {
        fid: user.fid,
        username: user.username,
        displayName: user.displayName || user.username,
        pfpUrl: user.pfp?.url || '',
        bio: user.profile?.bio?.text || '',
        followerCount: user.followerCount || 0,
        followingCount: user.followingCount || 0,
      };
    } catch (error) {
      console.error('Error fetching Farcaster user by username:', error);
      return null;
    }
  },

  async getCastsByUser(fid: number, limit: number = 10): Promise<FarcasterCast[]> {
    try {
      const response = await fetch(`${NEYNAR_BASE_URL}/farcaster/casts?fid=${fid}&limit=${limit}`, {
        headers: {
          'Authorization': `Bearer ${NEYNAR_API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const casts = data.result?.casts || [];

      return casts.map((cast: any) => ({
        hash: cast.hash,
        author: {
          fid: cast.author.fid,
          username: cast.author.username,
          displayName: cast.author.displayName || cast.author.username,
          pfpUrl: cast.author.pfp?.url || '',
          bio: cast.author.profile?.bio?.text || '',
          followerCount: cast.author.followerCount || 0,
          followingCount: cast.author.followingCount || 0,
        },
        text: cast.text,
        timestamp: cast.timestamp,
        replies: cast.replies?.count || 0,
        reactions: cast.reactions?.count || 0,
        recasts: cast.recasts?.count || 0,
      }));
    } catch (error) {
      console.error('Error fetching Farcaster casts:', error);
      return [];
    }
  },

  async publishCast(text: string, signerUuid: string): Promise<{ success: boolean; hash?: string; error?: string }> {
    try {
      const response = await fetch(`${NEYNAR_BASE_URL}/farcaster/cast`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${NEYNAR_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer_uuid: signerUuid,
          text: text,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return {
        success: true,
        hash: data.result?.cast?.hash,
      };
    } catch (error) {
      console.error('Error publishing cast:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },

  async reactToCast(castHash: string, signerUuid: string, reactionType: 'like' | 'recast'): Promise<{ success: boolean; error?: string }> {
    try {
      const response = await fetch(`${NEYNAR_BASE_URL}/farcaster/reaction`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${NEYNAR_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          signer_uuid: signerUuid,
          reaction_type: reactionType,
          target: castHash,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
      }

      return { success: true };
    } catch (error) {
      console.error('Error reacting to cast:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },

  async searchCasts(query: string, limit: number = 10): Promise<FarcasterCast[]> {
    try {
      const response = await fetch(`${NEYNAR_BASE_URL}/farcaster/cast/search?q=${encodeURIComponent(query)}&limit=${limit}`, {
        headers: {
          'Authorization': `Bearer ${NEYNAR_API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const casts = data.result?.casts || [];

      return casts.map((cast: any) => ({
        hash: cast.hash,
        author: {
          fid: cast.author.fid,
          username: cast.author.username,
          displayName: cast.author.displayName || cast.author.username,
          pfpUrl: cast.author.pfp?.url || '',
          bio: cast.author.profile?.bio?.text || '',
          followerCount: cast.author.followerCount || 0,
          followingCount: cast.author.followingCount || 0,
        },
        text: cast.text,
        timestamp: cast.timestamp,
        replies: cast.replies?.count || 0,
        reactions: cast.reactions?.count || 0,
        recasts: cast.recasts?.count || 0,
      }));
    } catch (error) {
      console.error('Error searching casts:', error);
      return [];
    }
  },

  // Helper function to extract learning-related content from Farcaster
  async getEducationalCasts(limit: number = 20): Promise<FarcasterCast[]> {
    const educationalKeywords = ['learn', 'tutorial', 'coding', 'programming', 'development', 'education', 'course', 'skill'];
    const allCasts: FarcasterCast[] = [];

    for (const keyword of educationalKeywords.slice(0, 3)) { // Limit API calls
      const casts = await this.searchCasts(keyword, Math.ceil(limit / 3));
      allCasts.push(...casts);
    }

    // Remove duplicates and sort by timestamp
    const uniqueCasts = allCasts.filter((cast, index, self) => 
      index === self.findIndex(c => c.hash === cast.hash)
    );

    return uniqueCasts
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }
};
