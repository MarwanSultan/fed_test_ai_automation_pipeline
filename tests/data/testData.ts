/**
 * Minimal data fixtures used by tests.
 * Expand these for real test accounts / CI secrets.
 */
const testAccounts = {
  veteran: {
    username: process.env.VA_VET_USER || 'vet@example.com',
    password: process.env.VA_VET_PASS || 'P@ssw0rd!',
  },
};

export const facility = 'VA Medical Center';
export const appointmentPayloads = [
  { type: 'Primary care', date: '2026-02-15', facility: facility },
  { type: 'Specialty care', date: '2026-03-01', facility: facility },
];

export const claimPayloads = [
  {
    type: 'initial',
    claimantId: 'TEST-CLAIMANT-001',
    title: 'Back condition - initial',
    serviceConnection: true,
  },
  {
    type: 'secondary',
    claimantId: 'TEST-CLAIMANT-002',
    title: 'Knee condition - secondary',
    serviceConnection: true,
  },
];

export default {
  testAccounts,
  appointmentPayloads,
  claimPayloads,
};
