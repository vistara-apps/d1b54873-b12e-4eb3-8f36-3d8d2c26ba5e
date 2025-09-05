import { NextRequest, NextResponse } from 'next/server';
import { userApi } from '@/lib/services/api';
import { farcasterService } from '@/lib/services/farcaster';

export async function POST(request: NextRequest) {
  try {
    const { farcasterId, username, bio, learningInterests } = await request.json();

    // Validate required fields
    if (!username) {
      return NextResponse.json(
        { error: 'Username is required' },
        { status: 400 }
      );
    }

    // If Farcaster ID is provided, fetch additional user data
    let farcasterData = null;
    if (farcasterId) {
      farcasterData = await farcasterService.getUserByFid(parseInt(farcasterId));
    }

    // Create or update user
    const userData = {
      username,
      bio: bio || farcasterData?.bio || '',
      learningInterests: learningInterests || [],
      farcasterId: farcasterId || null,
      avatar: farcasterData?.pfpUrl || null,
    };

    const user = await userApi.createUser(userData);

    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json(
      { error: 'Failed to authenticate user' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const user = await userApi.getUser(userId);

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { error: 'Failed to get user' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { userId, ...updates } = await request.json();

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      );
    }

    const user = await userApi.updateUser(userId, updates);

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Update user error:', error);
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}
