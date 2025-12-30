function calculateEMI() {
  const salary = Number(document.getElementById("salary").value);
  const emi = Number(document.getElementById("emi").value);
  const result = document.getElementById("result");

  if (!salary || !emi || salary <= 0 || emi <= 0) {
    alert("Please enter valid salary and EMI amounts");
    return;
  }

  const ratio = (emi / salary) * 100;
  result.className = "result";

  let message = "";

  if (ratio <= 30) {
    message = `✅ SAFE: Your EMI is ${ratio.toFixed(1)}% of your salary.`;
    result.classList.add("safe");
  } else if (ratio <= 40) {
    message = `⚠️ RISKY: Your EMI is ${ratio.toFixed(1)}%. Consider reducing it.`;
    result.classList.add("risky");
  } else {
    message = `🚨 EMI TRAP: ${ratio.toFixed(1)}% of your income is locked in EMIs.`;
    result.classList.add("trap");
  }

  const safeEmi = Math.round(salary * 0.3);

  result.innerHTML = `
    ${message}<br><br>
    Recommended Safe EMI: ₹${safeEmi}
  `;
  result.classList.remove("hidden");
}
