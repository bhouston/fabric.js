/**
 *
 * @param value value to check if NaN
 * @param [valueIfNaN]
 * @returns `fallback` is `value is NaN
 * @ensures number: Number.isNaN(value) || result === value
 */
export const ifNaN = (value: number, valueIfNaN?: number) => {
  return isNaN(value) && typeof valueIfNaN === 'number' ? valueIfNaN : value;
};
