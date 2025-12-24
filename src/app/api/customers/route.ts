import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import {
  createCustomerSchema,
  updateCustomerSchema,
} from '@/lib/validators/customer.validator';
import {
  createCustomer,
  findCustomerById,
  updateCustomer,
  softDeleteCustomer,
} from '@/lib/services/customer.service';

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(authHeader.split(' ')[1]);

    if (!payload) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const userId = payload.userId;

    const body = createCustomerSchema.parse(await req.json());

    const customer = await createCustomer(userId, {
      ...body,
      user: { connect: { id: userId } },
    });

    return NextResponse.json(
      { success: true, data: customer },
      { status: 201 }
    );
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
  }
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(authHeader.split(' ')[1]);
    if (!payload) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const userId = payload.userId;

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

export async function PUT(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');

    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(authHeader.split(' ')[1]);
    if (!payload) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const userId = payload.userId;

    if (!payload || payload.userId !== userId) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    if (payload.accountType !== 'CUSTOMER') {
      return NextResponse.json(
        { message: 'Only customers can update profile' },
        { status: 403 }
      );
    }

    const body = updateCustomerSchema.parse(await req.json());

    const updated = await updateCustomer(userId, body);

    return NextResponse.json({ success: true, data: updated });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
  }
}

export async function DELETE(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');

    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(authHeader.split(' ')[1]);

    if (!payload) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const userId = payload.userId;

    await softDeleteCustomer(userId);

    return NextResponse.json({
      success: true,
      message: 'Customer account deactivated',
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
  }
}
