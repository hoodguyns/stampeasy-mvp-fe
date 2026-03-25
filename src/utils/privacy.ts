
/**
 * Privacy & Data Masking Utilities
 * 
 * PRODUCTION: Always mask sensitive data in UI
 * Only unmask when user has explicit permission
 */

/**
 * Mask phone number
 * Example: +919876543210 -> +91-98******10
 */
export function maskPhone(phone: string): string {
  if (!phone) return '';
  
  // Remove all non-numeric characters except +
  const cleaned = phone.replace(/[^\d+]/g, '');
  
  if (cleaned.length < 10) return phone;
  
  // Get country code (if exists), first 2 digits, and last 2 digits
  const countryCode = cleaned.startsWith('+') ? cleaned.substring(0, 3) : '';
  const start = cleaned.substring(countryCode.length, countryCode.length + 2);
  const end = cleaned.substring(cleaned.length - 2);
  
  return `${countryCode}${countryCode ? '-' : ''}${start}${'*'.repeat(6)}${end}`;
}

/**
 * Mask email address
 * Example: user@example.com -> u***@example.com
 */
export function maskEmail(email: string): string {
  if (!email || !email.includes('@')) return email;
  
  const [localPart, domain] = email.split('@');
  
  if (localPart.length <= 2) {
    return `${localPart[0]}***@${domain}`;
  }
  
  return `${localPart[0]}${'*'.repeat(Math.min(localPart.length - 1, 7))}@${domain}`;
}

/**
 * Mask bank account number
 * Example: 1234567890123456 -> ************3456
 */
export function maskBankAccount(accountNumber: string): string {
  if (!accountNumber) return '';
  
  const cleaned = accountNumber.replace(/\D/g, '');
  
  if (cleaned.length < 4) return accountNumber;
  
  const lastFour = cleaned.substring(cleaned.length - 4);
  return `${'*'.repeat(Math.max(cleaned.length - 4, 8))}${lastFour}`;
}

/**
 * Mask Aadhaar number
 * Example: 123456789012 -> XXXX-XXXX-9012
 */
export function maskAadhaar(aadhaar: string): string {
  if (!aadhaar) return '';
  
  const cleaned = aadhaar.replace(/\D/g, '');
  
  if (cleaned.length !== 12) return aadhaar;
  
  const lastFour = cleaned.substring(8);
  return `XXXX-XXXX-${lastFour}`;
}

/**
 * Mask PAN number
 * Example: ABCDE1234F -> ABC****34F
 */
export function maskPAN(pan: string): string {
  if (!pan || pan.length !== 10) return pan;
  
  return `${pan.substring(0, 3)}****${pan.substring(8)}`;
}

/**
 * Mask address - show only city and state
 * Example: "123 MG Road, Andheri, Mumbai, Maharashtra, 400058" -> "Mumbai, Maharashtra"
 */
export function maskAddress(fullAddress: string): string {
  // This is a simple implementation
  // In production, use a proper address parsing library
  const parts = fullAddress.split(',').map(p => p.trim());
  
  if (parts.length < 2) return fullAddress;
  
  // Return last two parts (usually city, state)
  return parts.slice(-2).join(', ');
}

/**
 * Check if user can unmask data
 * Based on their role and relationship to the data
 */
export function canUnmaskData(
  userRole: string,
  dataOwner: string,
  currentUserId: string,
  orderStatus?: string
): boolean {
  // Admin can see everything
  if (userRole === 'admin') return true;
  
  // Data owner can see their own data
  if (dataOwner === currentUserId) return true;
  
  // Vendor can see customer data after order is assigned/accepted
  if (userRole === 'vendor' && orderStatus && ['assigned', 'processing', 'completed'].includes(orderStatus)) {
    return true;
  }
  
  // Customer can see vendor data after placing order
  if (userRole === 'customer' && orderStatus && ['created', 'paid', 'assigned', 'processing', 'completed'].includes(orderStatus)) {
    return true;
  }
  
  return false;
}