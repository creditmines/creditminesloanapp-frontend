// Eligibility Calculator
const eligForm = document.getElementById('eligibilityForm');
if (eligForm) {
  eligForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const age = parseInt(document.getElementById('age').value);
    const income = parseInt(document.getElementById('income').value);
    const result = document.getElementById('result');

    if (age >= 21 && age <= 60 && income >= 15000) {
      result.textContent = "✅ You are eligible for a loan up to ₹30,000!";
      result.style.color = "green";
    } else {
      result.textContent = "❌ Sorry, you don't meet the criteria (Age 21-60, Income ≥ ₹15,000).";
      result.style.color = "red";
    }
  });
}

// Ticket Form
const ticketForm = document.getElementById('ticketForm');
if (ticketForm) {
  ticketForm.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Ticket submitted! Our team will contact you within 24 hours.');
    this.reset();
  });
        }
