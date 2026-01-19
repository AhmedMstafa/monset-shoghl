import { NextResponse } from 'next/server';
import { UpdatePortfolioImageSchema } from '@/lib/validators/portfolio-image.validator';
import { updatePortfolioImage } from '@/lib/services/portfolio-image.service';
import { verifyToken } from '@/lib/services/auth.register.service';
export async function PUT(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const portfolioImageId = Number(id);
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Authorization header missing or malformed' },
        { status: 401 },
      );
    }
    const token = authHeader.split(' ')[1];

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 },
      );
    }
    const data = UpdatePortfolioImageSchema.parse(await req.json());
    const portfolioImage = await updatePortfolioImage(portfolioImageId, data);
    return NextResponse.json(
      { success: true, portfolioImage },
      { status: 201 },
    );
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
