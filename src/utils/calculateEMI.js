
export function calculateEMI(amount, rate, tenure) {
  const principal = Number(amount);
  const annualRate = Number(rate);
  const years = Number(tenure);

  const monthlyRate = annualRate / 1200;
  const months = years * 12;

  // Validate inputs
  if (
    ![principal, annualRate, years].every(Number.isFinite) ||
    principal <= 0 ||
    annualRate < 0 ||
    years <= 0 ||
    !Number.isInteger(months)
  ) {
    return {
      emi: 0,
      totalInterest: 0,
      totalAmount: 0
    };
  }

  let emi;

  // Handle zero interest rate separately
  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    emi =
      (principal * monthlyRate) /
      (1 - Math.pow(1 + monthlyRate, -months));
  }

  const totalAmount = emi * months;
  const totalInterest = totalAmount - principal;

  return {
    emi,
    totalInterest,
    totalAmount
  };
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
