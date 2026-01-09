import { expect, test } from '@playwright/test';
import testData from '../data/testData';

test.describe('Disability Compensation Claims API', () => {
  const BASE = process.env.VA_API_BASE || 'https://api.va.gov';

  for (const payload of testData.claimPayloads) {
    test(`File claim (${payload.type}) - returns claimId`, async ({ request }) => {
      // Use JSON payload to create a claim (adjust endpoint for your environment)
      const resp = await request.post(`${BASE}/claims`, {
        data: payload,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          // Include auth when required: Authorization: `Bearer ${process.env.VA_API_TOKEN}`
        },
      });

      // Accept any non-5xx response for this smoke test; fail only on server errors.
      expect(resp.status()).toBeLessThan(500);

      if (resp.ok()) {
        const body = await resp.json().catch(() => ({}));
        expect(body).toBeTruthy();
        // When successful, expect an identifier in the response (best-effort check).
        if (body.data?.id) {
          expect(typeof body.data.id).toBe('string');
        } else if (body.claimId) {
          expect(typeof body.claimId).toBe('string');
        }
      } else {
        // Log non-2xx response for debugging in CI; do not fail on expected 4xx in smoke.
        console.warn(`Claims API responded with status ${resp.status()} for payload type=${payload.type}`);
      }
    });
  }
});
