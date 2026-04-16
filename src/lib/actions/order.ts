'use server';

import { revalidatePath } from 'next/cache';
import {
  createOrderSchema,
  updateOrderSchema,
  CreateOrderInput,
  UpdateOrderInput,
} from '@/lib/validations/order.validator';
import * as OrderService from '@/lib/services/order.service';
import { ActionResponse } from '@/types/api';
import { auth } from '../auth';

export async function createOrderAction(
  data: CreateOrderInput,
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    return {
      success: false,
      message: 'Unauthorized: Only customers can create orders.',
    };
  }
  try {
    const customerId = parseInt(session.user.id);
    const validatedData = createOrderSchema.parse(data);
    const order = await OrderService.createOrder(customerId, validatedData);

    revalidatePath('/orders');

    return {
      success: true,
      data: order,
      message: 'Order created successfully!',
    };
  } catch (error: unknown) {
    console.error('Create Order Action Error:', error);

    if (error) {
      return {
        success: false,
        message: 'Validation failed. Please check your input.',
      };
    }

    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'An unexpected error occurred',
    };
  }
}

export async function updateOrderAction(
  orderId: number,
  customerId: number,
  data: UpdateOrderInput,
): Promise<ActionResponse> {
  try {
    const validatedData = updateOrderSchema.parse({ ...data, orderId });
    const updatedOrder = await OrderService.updateOrder(
      orderId,
      customerId,
      validatedData,
    );

    revalidatePath(`/orders/${orderId}`);
    revalidatePath('/orders');

    return {
      success: true,
      data: updatedOrder,
      message: 'Order updated successfully!',
    };
  } catch (error: unknown) {
    console.error('Update Order Action Error:', error);

    if (error) {
      return {
        success: false,
        message: 'Validation failed. Please check your input.',
      };
    }

    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to update order',
    };
  }
}

export async function deleteOrderAction(
  orderId: number,
  customerId: number,
): Promise<ActionResponse> {
  try {
    await OrderService.closeOrder(orderId, customerId);
    revalidatePath(`/orders/${orderId}`);
    revalidatePath('/orders');
    return { success: true, message: 'Order deleted successfully!' };
  } catch (error: unknown) {
    console.error('Delete Order Action Error:', error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : 'Failed to delete order',
    };
  }
}

export async function closeOrderAction(
  orderId: number,
  customerId: number,
): Promise<ActionResponse> {
  try {
    const order = await OrderService.closeOrder(orderId, customerId);
    revalidatePath(`/orders/${orderId}`);
    return { success: true, message: 'Order closed successfully!' };
  } catch (error: unknown) {
    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to close order',
    };
  }
}
