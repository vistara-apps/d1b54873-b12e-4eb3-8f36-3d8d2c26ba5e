import { NextRequest, NextResponse } from 'next/server';
import { postsApi } from '@/lib/services/api';
import { aiService } from '@/lib/services/openai';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit');
    const type = searchParams.get('type');

    let posts = await postsApi.getPosts(limit ? parseInt(limit) : undefined);

    // Filter by type if specified
    if (type) {
      posts = posts.filter(post => post.type === type);
    }

    return NextResponse.json({ posts });
  } catch (error) {
    console.error('Get posts error:', error);
    return NextResponse.json(
      { error: 'Failed to get posts' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { authorId, content, type, tags } = await request.json();

    // Validate required fields
    if (!authorId || !content || !type) {
      return NextResponse.json(
        { error: 'Author ID, content, and type are required' },
        { status: 400 }
      );
    }

    // Moderate content using AI
    const moderation = await aiService.moderateContent(content);
    if (moderation.flagged) {
      return NextResponse.json(
        { error: `Content moderation failed: ${moderation.reason}` },
        { status: 400 }
      );
    }

    // Generate tags if not provided
    let finalTags = tags;
    if (!tags || tags.length === 0) {
      finalTags = await aiService.generateTags(content);
    }

    const postData = {
      authorId,
      content,
      type,
      tags: finalTags || [],
    };

    const post = await postsApi.createPost(postData);

    return NextResponse.json({ post }, { status: 201 });
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    );
  }
}
