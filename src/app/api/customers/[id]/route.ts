import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import { findCustomerById } from '@/lib/services/customer.service';

export async function GET(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const userId = Number(id);

    if (isNaN(userId)) {
      return NextResponse.json({ message: 'Invalid user id' }, { status: 400 });
    }

    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(authHeader.split(' ')[1]);

    if (!payload) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const customer = await findCustomerById(userId);

    if (!customer) {
      return NextResponse.json(
        { message: 'Customer profile not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: customer });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
  }
}
