import { api } from './client';
import type { SupportKind, SupportTicket } from './types';

export const publicApi = {
  /** Submit a contact or customer-support message (no auth). */
  submitTicket(input: { name: string; email: string; subject: string; message: string; kind: SupportKind }) {
    return api.post<SupportTicket>('/support', input).then((r) => r.data);
  },
};
