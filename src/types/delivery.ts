export type DeliveryAttachmentInput = {
  url: string;
  type: string;
};

export type CreateDeliveryInput = {
  details: string;
  attachments?: DeliveryAttachmentInput[];
};

export interface DeliveryFormProps {
  orderId: number;
}
