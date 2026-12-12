/**
 * Converts numeric LKR amounts to formal English words for cheque writing.
 */

const ONES = ["", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE"];
const TEENS = ["TEN", "ELEVEN", "TWELVE", "THIRTEEN", "FOURTEEN", "FIFTEEN", "SIXTEEN", "SEVENTEEN", "EIGHTEEN", "NINETEEN"];
const TENS = ["", "", "TWENTY", "THIRTY", "FORTY", "FIFTY", "SIXTY", "SEVENTY", "EIGHTY", "NINETY"];
const SCALES = ["", "THOUSAND", "MILLION", "BILLION"];

function convertGroup(n: number): string {
  let res = "";
  if (n >= 100) {
    res += ONES[Math.floor(n / 100)] + " HUNDRED ";
    n %= 100;
  }
  if (n >= 10 && n <= 19) {
    res += TEENS[n - 10] + " ";
  } else if (n >= 20 || n > 0) {
    if (n >= 20) {
      res += TENS[Math.floor(n / 10)] + " ";
      n %= 10;
    }
    if (n > 0) {
      res += ONES[n] + " ";
    }
  }
  return res.trim();
}

export function numberToWords(num: number): string {
  if (num === 0) return "ZERO RUPEES ONLY";
  
  const parts = num.toFixed(2).split(".");
  let rupees = parseInt(parts[0]);
  const cents = parseInt(parts[1]);

  let res = "";
  let scaleIdx = 0;

  if (rupees === 0) {
    res = "ZERO";
  } else {
    while (rupees > 0) {
      const group = rupees % 1000;
      if (group > 0) {
        const groupStr = convertGroup(group);
        res = groupStr + (SCALES[scaleIdx] ? " " + SCALES[scaleIdx] : "") + (res ? " " + res : "");
      }
      rupees = Math.floor(rupees / 1000);
      scaleIdx++;
    }
  }

  res = res.trim() + " RUPEES";

  if (cents > 0) {
    res += " AND " + convertGroup(cents) + " CENTS";
  }

  return res + " ONLY";
}
