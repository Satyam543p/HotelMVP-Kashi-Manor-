/**
 * Calculates the number of nights between two date strings (YYYY-MM-DD).
 * Returns 0 if dates are invalid or check-out is before/same as check-in.
 */
export const calculateNights = (checkInStr, checkOutStr) => {
  if (!checkInStr || !checkOutStr) return 0;
  const checkIn = new Date(checkInStr);
  const checkOut = new Date(checkOutStr);
  const diffTime = checkOut.getTime() - checkIn.getTime();
  if (diffTime <= 0) return 0;
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Calculates the total price based on nightly rate and date range.
 */
export const calculateTotalPrice = (pricePerNight, checkInStr, checkOutStr) => {
  const nights = calculateNights(checkInStr, checkOutStr);
  return pricePerNight * nights;
};
