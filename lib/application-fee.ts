/**
 * Application fee by programme type (values of the "Programme Type" select
 * in components/ApplicationForm.tsx).
 *
 * - Certificate & Diploma: UGX 30,000
 * - Undergraduate (Bachelor's) & Postgraduate Diploma: UGX 50,000
 */
const APPLICATION_FEES: Record<string, number> = {
  Certificate: 30000,
  Diploma: 30000,
  Undergraduate: 50000,
  Postgraduate: 50000,
};

const DEFAULT_APPLICATION_FEE = 50000;

export function getApplicationFee(programmeType: string | undefined | null): number {
  return (programmeType && APPLICATION_FEES[programmeType]) || DEFAULT_APPLICATION_FEE;
}

/** e.g. "UGX 30,000" */
export function formatApplicationFee(programmeType: string | undefined | null): string {
  return `UGX ${getApplicationFee(programmeType).toLocaleString('en-US')}`;
}
