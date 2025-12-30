import { NextResponse } from 'next/server';
import {
  createOrderSchema,
  deleteOrderSchema,
  updateOrderSchema,
} from '@/lib/validators/order.validator';
import { verifyToken } from '@/lib/services/auth.register.service';
import {
  closeOrder,
  createOrder,
  findOrderById,
  updateOrder,
} from '@/lib/services/order.service';

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const userId = Number(payload.userId);
    const body = createOrderSchema.parse(await req.json());

    const order = await createOrder(userId, { ...body });
    return NextResponse.json(order, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('Authorization')?.split(' ')[1];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const body = createOrderSchema.parse(await req.json());

    const orderById = Number(body.orderId);

    const order = await findOrderById(orderById);

    return NextResponse.json(order, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }
}

export async function PUT(req: Request) {
  try {
    const authHeader = req.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const userId = Number(payload.userId);
    const body = updateOrderSchema.parse(await req.json());
    const { orderId, skills, ...updateData } = body;
const order = await updateOrder(orderId, userId, {
  ...updateData,
  skills,
});


    return NextResponse.json(order, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }
}

export async function DELETE(req: Request) {
  try {
    const authHeader = req.headers.get('Authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const userId = Number(payload.userId);
    const body = deleteOrderSchema.parse(await req.json());
    const orderById = Number(body.orderId);
    console.log(orderById, userId);
    const order = await closeOrder(orderById, userId);

    return NextResponse.json(order, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }
}
