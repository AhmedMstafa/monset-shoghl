import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import { getReviewsForWorker } from '@/lib/services/review.service';

export async function GET(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const workerId = Number(id);
    if (isNaN(workerId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid worker ID' },
        { status: 400 }
      );
    }

    const authHeader = req.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const payload = verifyToken(token);
      if (!payload) {
        return NextResponse.json(
          { success: false, error: 'Invalid or expired token' },
          { status: 401 }
        );
      }
    }

    const { reviews, averageRating } = await getReviewsForWorker(workerId);

    if (reviews.length === 0) {
      return NextResponse.json(
        {
          success: true,
          reviews: [],
          averageRating: 0,
          message: 'No reviews found',
        },
        { status: 200 }
      );
    }

    return NextResponse.json({
      success: true,
      reviews,
      averageRating,
      totalReviews: reviews.length,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
