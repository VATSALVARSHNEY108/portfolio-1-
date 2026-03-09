import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const username = 'VATSAL_VARSHNEY';
    
    const query = `
      query getUserProfile($username: String!) {
        matchedUser(username: $username) {
          username
          submitStats: submitStatsGlobal {
            acSubmissionNum {
              difficulty
              count
              submissions
            }
          }
          profile {
            ranking
            reputation
            starRating
          }
        }
      }
    `;

    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables: { username },
      }),
    });

    const data = await response.json();

    if (!data.data || !data.data.matchedUser) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const user = data.data.matchedUser;
    const submissions = user.submitStats.acSubmissionNum;

    const stats = {
      username: user.username,
      ranking: user.profile.ranking,
      totalSolved: submissions.reduce((acc: number, item: { count: number }) => acc + item.count, 0),
      easy: submissions.find((item: { difficulty: string }) => item.difficulty === 'Easy')?.count || 0,
      medium: submissions.find((item: { difficulty: string }) => item.difficulty === 'Medium')?.count || 0,
      hard: submissions.find((item: { difficulty: string }) => item.difficulty === 'Hard')?.count || 0,
    };

    return NextResponse.json(stats);
  } catch (error) {
    console.error('Error fetching LeetCode stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch LeetCode stats' },
      { status: 500 }
    );
  }
}

