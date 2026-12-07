import type { APIRequestContext } from '@playwright/test';
import { sendSmsBulk } from '../../src/api/compose';
import type { SendSmsPayload } from '../../src/types/compose.types';

export interface SeededCampaign {
  deliveryName: string;
  text: string;
  sender: string;
  phone: string;
}

/**
 * Seed several scheduled campaigns via the send-SMS API.
 * All created campaigns land in the "Waiting" step.
 * Returns array of seeded campaign metadata for assertions.
 */
export async function seedCampaigns(
  req: APIRequestContext,
  token: string,
  count = 3
): Promise<SeededCampaign[]> {
  const { payloads } = await sendSmsBulk({
    req,
    token,
    count,
    senderId: 96,
    phone: '+380963931256',
    text: 'AUTO_CAMP_TEXT',
    deliveryNamePrefix: 'AUTO_CAMP',
    startInDays: 30,
  });

  return payloads.map((p: SendSmsPayload) => ({
    deliveryName: p.deliveryName,
    text: p.text,
    sender: 'Test sender',
    phone: p.phone,
  }));
}
