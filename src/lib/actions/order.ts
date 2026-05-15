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
import { client } from '../prisma';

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

export async function getCustomerOrdersAction(): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    return { success: false, message: 'Unauthorized' };
  }

  try {
    const customerId = parseInt(session.user.id);
    const orders = await OrderService.findCustomerOrders(customerId);

    return {
      success: true,
      data: orders,
      message: 'Orders fetched successfully',
    };
  } catch {
    return {
      success: false,
      message: 'Failed to fetch orders',
    };
  }
}

export async function deleteOrderAction(orderId: number, customerId: number) {
  await OrderService.deleteOrder(orderId, customerId);
  revalidatePath('/orders');
}

export async function toggleOrderAction(
  orderId: number,
  customerId: number,
  currentStatus: client.OrderStatus,
) {
  const newStatus = currentStatus === 'PAUSED' ? 'OPEN' : 'PAUSED';
  await OrderService.toggleOrderStatus(orderId, customerId, newStatus);
  revalidatePath(`/orders/${orderId}`);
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

export async function getPublicOrdersAction(): Promise<ActionResponse> {
  try {
    const orders = await OrderService.findAllOrders();
    return {
      success: true,
      data: orders,
      message: 'Orders fetched successfully',
    };
  } catch {
    return {
      success: false,
      message: 'Failed to fetch orders',
    };
  }
}

export async function getCustomerOrdersByStatusAction(
  status?: 'IN_PROGRESS' | 'OPEN' | 'CLOSED',
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    return { success: false, message: 'Unauthorized' };
  }
  try {
    const customerId = parseInt(session.user.id);
    const orders = await OrderService.findCustomerOrdersByStatus(
      customerId,
      status as 'IN_PROGRESS' | 'OPEN' | 'CLOSED' | undefined,
    );
    return { success: true, data: orders };
  } catch {
    return {
      success: false,
      message: 'Failed to fetch orders by status',
    };
  }
}
