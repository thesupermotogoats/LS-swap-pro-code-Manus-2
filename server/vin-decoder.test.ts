import { describe, it, expect } from 'vitest';
import { decodeVIN, checkLSCompatibility } from './vin-decoder';

describe('VIN Decoder', () => {
  it('validates VIN format', async () => {
    const result = await decodeVIN('INVALID');
    expect(result.errorCode).toBe('INVALID_VIN');
  });

  it('checks LS compatibility', () => {
    const result = checkLSCompatibility({ make: 'Chevrolet', year: 2000, bodyClass: 'Truck' });
    expect(result.compatible).toBe(true);
    expect(result.difficulty).toBeDefined();
  });
});
