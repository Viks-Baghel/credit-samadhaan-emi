
import { useState } from "react";

import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import {
  RotateCcw,
  ShieldCheck,
  ArrowUpRight,
  Info
} from "lucide-react";

import {
  calculateEMI,
  formatCurrency
} from "../utils/calculateEMI";

function EMICalculator() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(10);
  const [tenure, setTenure] = useState(5);

  const fields = [
    {
      id: "amount",
      label: "Loan Amount",
      unit: "₹",
      value: amount,
      setter: setAmount,
      min: 10000,
      max: 5000000,
      step: 10000
    },
    {
      id: "rate",
      label: "Annual Interest Rate",
      unit: "%",
      value: rate,
      setter: setRate,
      min: 0,
      max: 30,
      step: 0.1
    },
    {
      id: "tenure",
      label: "Loan Tenure (Years)",
      unit: "Yr",
      value: tenure,
      setter: setTenure,
      min: 1,
      max: 30,
      step: 1
    }
  ];

  const isValid = fields.every((field) =>
    field.value !== "" &&
    Number.isFinite(Number(field.value)) &&
    Number(field.value) >= field.min &&
    Number(field.value) <= field.max
  ) && Number.isInteger(Number(tenure));

  const { emi, totalInterest, totalAmount } = isValid
    ? calculateEMI(amount, rate, tenure)
    : { emi: 0, totalInterest: 0, totalAmount: 0 };

  const chartData = [
    {
      name: "Principal Amount",
      value: isValid ? Number(amount) : 0,
      fill: "#21866c"
    },
    {
      name: "Total Interest",
      value: totalInterest,
      fill: "#e8ac50"
    }
  ];

  function resetCalculator() {
    setAmount(500000);
    setRate(10);
    setTenure(5);
  }

  function getRangeLabel(field, value) {
    if (field.id === "amount") {
      return formatCurrency(value);
    }

    if (field.id === "rate") {
      return `${value}%`;
    }

    return `${value} years`;
  }

  return (
    <main className="main-container">

      <div className="breadcrumb">
        <a href="https://creditsamadhaan.com/">Home</a>
        <span>/</span>
        <span>Financial Tools</span>
        <span>/</span>
        <strong>EMI Calculator</strong>
      </div>

      <section className="page-heading">

        <span className="eyebrow">
          FREE FINANCIAL TOOL
        </span>

        <h1>EMI Calculator</h1>

        <p>
          Calculate your monthly loan installments,
          understand your interest costs and plan
          your repayments with confidence.
        </p>

      </section>

      <section className="calculator-card">

        <div className="input-section">

          <h2>Loan Details</h2>

          <p className="section-description">
            Enter your loan details below.
          </p>

          {fields.map((field) => (

            <div className="input-group" key={field.id}>

              <div className="input-header">

                <label htmlFor={field.id}>
                  {field.label}
                </label>

                <div className="number-input">

                  <span>{field.unit}</span>

                  <input
                    id={field.id}
                    type="number"
                    value={field.value}
                    min={field.min}
                    max={field.max}
                    step={field.id === "rate" ? 0.1 : 1}
                    onChange={(e) =>
                      field.setter(e.target.value)
                    }
                  />

                </div>

              </div>

              <input
                type="range"
                aria-label={field.label}
                min={field.min}
                max={field.max}
                step={field.step}
                value={Math.min(
                  field.max,
                  Math.max(field.min, Number(field.value))
                )}
                onChange={(e) =>
                  field.setter(Number(e.target.value))
                }
              />

              <div className="range-labels">

                <span>
                  {getRangeLabel(field, field.min)}
                </span>

                <span>
                  {getRangeLabel(field, field.max)}
                </span>

              </div>

            </div>

          ))}

          {!isValid && (
            <p className="error-message" role="alert">
              Enter values within the displayed ranges.
              Tenure must be a whole number of years.
            </p>
          )}

          <button
            className="reset-button"
            onClick={resetCalculator}
          >
            <RotateCcw size={17} />
            Reset Calculator
          </button>

        </div>

        <div className="result-section">

          <p className="result-label">
            Estimated Monthly EMI
          </p>

          <h2 className="emi-value" aria-live="polite">
            {isValid ? formatCurrency(emi) : "—"}
          </h2>

          <span className="monthly-text">
            Monthly installment
          </span>

          <div className="chart-container">

            {isValid && (
              <ResponsiveContainer width="100%" height={220}>

                <PieChart>

                  <Pie
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={65}
                    outerRadius={100}
                    startAngle={90}
                    endAngle={-270}
                    stroke="none"
                    isAnimationActive={false}
                  />

                  <Tooltip
                    formatter={(value) =>
                      formatCurrency(value)
                    }
                  />

                </PieChart>

              </ResponsiveContainer>
            )}

            {isValid && (
              <div className="chart-center">

                <span>Principal</span>

                <strong>
                  {(Number(amount) / totalAmount * 100)
                    .toFixed(1)}%
                </strong>

              </div>
            )}

          </div>

          <div className="result-row">

            <span>
              <i className="dot principal-dot" />
              Principal Amount
            </span>

            <strong>
              {isValid ? formatCurrency(amount) : "—"}
            </strong>

          </div>

          <div className="result-row">

            <span>
              <i className="dot interest-dot" />
              Total Interest
            </span>

            <strong>
              {isValid ? formatCurrency(totalInterest) : "—"}
            </strong>

          </div>

          <div className="total-row">

            <span>Total Repayment</span>

            <strong>
              {isValid ? formatCurrency(totalAmount) : "—"}
            </strong>

          </div>

        </div>

      </section>

      <div className="disclaimer">

        <Info size={17} />

        <p>
          This calculator provides indicative estimates.
          Actual repayments may vary depending on lender
          terms, processing fees and additional charges.
        </p>

      </div>

      <section className="credit-guide">

        <div className="guide-icon">
          <ShieldCheck size={32} />
        </div>

        <div>

          <h2>Build a healthier credit score</h2>

          <p>
            Paying your EMIs on time and managing your
            credit responsibly can help improve your
            credit profile over time.
          </p>

          <a
            href="https://creditsamadhaan.com/guides/how-to-improve-cibil-score/"
          >
            Learn how to improve your CIBIL score
            <ArrowUpRight size={16} />
          </a>

        </div>

      </section>

      <section className="information-section">

        <h2>What is an EMI?</h2>

        <p>
          An Equated Monthly installment (EMI) is the
          amount you repay every month towards a loan.
          It consists of both the principal and interest.
        </p>

        <h2>How does the EMI calculator work?</h2>

        <p>
          Enter your loan amount, annual interest rate
          and repayment tenure. The calculator instantly
          calculates your estimated monthly EMI, total
          interest and overall repayment amount.
        </p>

        <h2>Frequently Asked Questions</h2>

        <details>
          <summary>Does a longer tenure reduce my EMI?</summary>
          <p>
            Yes. A longer tenure generally reduces your
            monthly EMI but increases the total interest
            paid over the loan period when the rate stays
            the same.
          </p>
        </details>

        <details>
          <summary>Does missing an EMI affect my CIBIL score?</summary>
          <p>
            Missed or late payments reported by lenders
            can negatively affect your credit score.
          </p>
        </details>

        <details>
          <summary>Is this EMI calculator free?</summary>
          <p>
            Yes. You can calculate and compare loan
            repayment estimates without registration.
          </p>
        </details>

      </section>

    </main>
  );
}

export default EMICalculator;
