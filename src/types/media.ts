export type Attachment = {
  id?: number | string;
  url: string;
  type?: 'IMAGE' | 'VIDEO' | 'FILE';
};

export interface AdImagesSliderProps {
  attachments: Attachment[];
}
