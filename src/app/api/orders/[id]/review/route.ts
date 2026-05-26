import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import { createReview, getReviewForOrder } from '@/lib/services/review.service';
import { createReviewSchema } from '@/lib/validations/review.validator';

export async function GET(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;

    const orderId = Number(id);
    if (isNaN(orderId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid order ID' },
        { status: 400 },
      );
    }

    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 },
      );
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid or expired token' },
        { status: 401 },
      );
    }

    const review = await getReviewForOrder(orderId);

    if (!review) {
      return NextResponse.json(
        { success: false, error: 'No review found for this order' },
        { status: 404 },
      );
    }

    return NextResponse.json({
      success: true,
      review,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { success: false, message: message },
      { status: 500 },
    );
  }
}

export async function POST(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const orderId = Number(id);
    if (isNaN(orderId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid order ID' },
        { status: 400 },
      );
    }

    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 },
      );
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid or expired token' },
        { status: 401 },
      );
    }

    if (payload.accountType !== 'CUSTOMER') {
      return NextResponse.json(
        { success: false, error: 'Only customers can create reviews' },
        { status: 403 },
      );
    }

    const body = await req.json();
    const data = createReviewSchema.parse(body);

    const newReview = await createReview(orderId, payload.userId, data);

    return NextResponse.json(
      {
        success: true,
        message: 'Review created successfully',
        review: newReview,
      },
      { status: 201 },
    );
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 400 },
      );
    }

    const message =
      error instanceof Error ? error.message : 'Internal server error';

    return NextResponse.json(
      { success: false, error: message },
      {
        status:
          error instanceof Error && error.message.includes('already exists')
            ? 409
            : 500,
      },
    );
  }
}
