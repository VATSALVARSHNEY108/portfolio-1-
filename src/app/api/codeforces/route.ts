import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const handle = 'Vatsal.Varshney';
    
    const response = await fetch(`https://codeforces.com/api/user.info?handles=${handle}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch Codeforces data');
    }
    
    const data = await response.json();
    
    if (data.status !== 'OK' || !data.result || data.result.length === 0) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }
    
    const user = data.result[0];
    
    const stats = {
      handle: user.handle,
      rating: user.rating || 0,
      maxRating: user.maxRating || 0,
      rank: user.rank || 'unrated',
      maxRank: user.maxRank || 'unrated',
      contribution: user.contribution || 0,
      friendsCount: user.friendOfCount || 0,
      organization: user.organization || '',
    };
    
    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching Codeforces stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch Codeforces stats' },
      { status: 500 }
    );
  }
}

