// phone num format
export function normalizePhone(input) {
    if (!input) return '';
    // Keep first + (if have), remove other signs
    const trimmed = input.trim();
    const leadingPlus = trimmed.startsWith('+');
    const digitsOnly = trimmed.replace(/[^\d]/g, '');
    return leadingPlus ? `+${digitsOnly}` : digitsOnly;
  }
  
  export function isValidPhone(input) {
    // Normalize
    const p = normalizePhone(input);
    if (!p) return false;
  
    // Only numbers or start with +
    if (p.startsWith('+')) {
      const digits = p.slice(1);
      // Total length (including country code & local number) is between 8..15
      if (digits.length < 8 || digits.length > 15) return false;
      // Country code cannot start with 0
      if (digits[0] === '0') return false;
  
      // First 1..3 are country code，others between 4..12 are local number
      let ok = false;
      for (let ccLen = 1; ccLen <= 3; ccLen++) {
        if (digits.length - ccLen < 4) break; // Local number cannot lower than 4
        const subscriber = digits.slice(ccLen);
        if (subscriber.length >= 4 && subscriber.length <= 12) {
          ok = true;
          break;
        }
      }
      return ok;
    } else {
      // Local number (no +), length between 9..10
      return /^\d{9,10}$/.test(p);
    }
  }