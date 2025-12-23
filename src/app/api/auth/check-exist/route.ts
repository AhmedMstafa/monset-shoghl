import { NextResponse } from 'next/server';
import { isUserExist } from '@/lib/services/user.service';

export async function POST(req: Request) {
  try {
    const { phone, email } = await req.json();

    if (!phone && !email) {
      return NextResponse.json(
        { success: false, error: 'Phone or Email required' },
        { status: 400 }
      );
    }

    const user = await isUserExist(phone, email);

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'User not found' },
        { status: 404 }
      );
    }
    return NextResponse.json({
      success: true,
      exists: !!user,
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: 'Unknown error occurred',
      },
      { status: 400 }
    );
  }
}
