export type SupportedLanguage = 'en' | 'te' | 'hi';

export interface WhatsAppReplyButton {
  id: string;
  title: string; // Max 20 chars
}

export interface WhatsAppListRow {
  id: string;
  title: string; // Max 24 chars
  description?: string; // Max 72 chars
}

export interface WhatsAppListSection {
  title: string; // Max 24 chars
  rows: WhatsAppListRow[];
}

export type WhatsAppOutgoingMessage =
  | {
      type: 'text';
      body: string; // Max 4096 chars
      previewUrl?: boolean;
    }
  | {
      type: 'buttons';
      header?: string; // Max 60 chars
      body: string; // Max 1024 chars
      footer?: string; // Max 60 chars
      buttons: WhatsAppReplyButton[]; // 1..3 buttons
    }
  | {
      type: 'list';
      header?: string; // Max 60 chars
      body: string; // Max 1024 chars
      footer?: string; // Max 60 chars
      buttonLabel: string; // Max 20 chars
      sections: WhatsAppListSection[]; // Total rows <= 10
    };

export interface WhatsAppIncomingMessage {
  from: string;
  id: string;
  timestamp?: string;
  type:
    | 'text'
    | 'interactive'
    | 'image'
    | 'document'
    | 'audio'
    | 'video'
    | 'sticker'
    | 'location'
    | 'contacts'
    | 'button'
    | string;
  text?: { body?: string };
  interactive?: {
    type?: 'button_reply' | 'list_reply' | string;
    button_reply?: { id?: string; title?: string };
    list_reply?: { id?: string; title?: string; description?: string };
  };
  button?: { payload?: string; text?: string };
}

export interface WhatsAppWebhookValue {
  messaging_product?: string;
  metadata?: {
    display_phone_number?: string;
    phone_number_id?: string;
  };
  messages?: WhatsAppIncomingMessage[];
  statuses?: Array<Record<string, unknown>>;
}

export interface WhatsAppWebhookPayload {
  object?: string;
  entry?: Array<{
    id?: string;
    changes?: Array<{
      field?: string;
      value?: WhatsAppWebhookValue;
    }>;
  }>;
}
