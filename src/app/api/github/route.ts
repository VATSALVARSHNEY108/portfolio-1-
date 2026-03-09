import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const username = 'VATSALVARSHNEY108';
    
    const response = await fetch(`https://api.github.com/users/${username}`, {
      headers: {
        'Accept': 'application/vnd.github.v3+json',
      },
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch GitHub data');
    }
    
    const data = await response.json();
    
    const stats = {
      login: data.login,
      name: data.name || data.login,
      publicRepos: data.public_repos || 0,
      followers: data.followers || 0,
      following: data.following || 0,
      avatarUrl: data.avatar_url,
      profileUrl: data.html_url,
      bio: data.bio,
    };
    
    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching GitHub stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch GitHub stats' },
      { status: 500 }
    );
  }
}
