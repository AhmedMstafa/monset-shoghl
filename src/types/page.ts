export interface AdPageProps {
  params: Promise<{ id: string }>;
}

export interface EditOrderPageProps {
  params: Promise<{ id: string }>;
}

export interface PublicOrderPageProps {
  params: Promise<{ id: string }>;
}

export interface WorkerOrderPageProps {
  params: Promise<{ id: string }>;
}

export interface WorkerDetailPageProps {
  params: Promise<{ id: string }>;
}

export interface CustomerOrderPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ payment?: string }>;
}

export interface OrderPaymentPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ payment?: string }>;
}
