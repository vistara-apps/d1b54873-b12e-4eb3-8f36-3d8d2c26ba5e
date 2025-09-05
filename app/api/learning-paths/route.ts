import { NextRequest, NextResponse } from 'next/server';
import { learningPathApi } from '@/lib/services/api';
import { aiService } from '@/lib/services/openai';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = searchParams.get('limit');
    const skill = searchParams.get('skill');
    const difficulty = searchParams.get('difficulty');

    let paths = await learningPathApi.getLearningPaths(limit ? parseInt(limit) : undefined);

    // Filter by skill if specified
    if (skill) {
      paths = paths.filter(path => 
        path.skill.toLowerCase().includes(skill.toLowerCase())
      );
    }

    // Filter by difficulty if specified
    if (difficulty) {
      paths = paths.filter(path => path.difficulty === difficulty);
    }

    return NextResponse.json({ paths });
  } catch (error) {
    console.error('Get learning paths error:', error);
    return NextResponse.json(
      { error: 'Failed to get learning paths' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { title, description, skill, resources, difficulty, estimatedTime } = await request.json();

    // Validate required fields
    if (!title || !skill || !difficulty || !estimatedTime) {
      return NextResponse.json(
        { error: 'Title, skill, difficulty, and estimated time are required' },
        { status: 400 }
      );
    }

    // Generate description using AI if not provided
    let finalDescription = description;
    if (!description && resources && resources.length > 0) {
      finalDescription = await aiService.generateLearningPathSummary(resources);
    }

    const pathData = {
      title,
      description: finalDescription || 'A comprehensive learning path to develop new skills.',
      skill,
      resources: resources || [],
      difficulty,
      estimatedTime,
    };

    const path = await learningPathApi.createLearningPath(pathData);

    return NextResponse.json({ path }, { status: 201 });
  } catch (error) {
    console.error('Create learning path error:', error);
    return NextResponse.json(
      { error: 'Failed to create learning path' },
      { status: 500 }
    );
  }
}
