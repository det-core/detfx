/* =========================================
   D.E.T Fx — Payment JS
   Handles Paystack initialization flow
   ========================================= */

// Called when user clicks Pay Now
async function initPayment(planId) {
  const plan = DET_CONFIG.plans[planId];
  if (!plan) {
    window.DET.showToast('Invalid plan selected.', 'error');
    return;
  }

  // Prompt for email
  const email = promptEmail();
  if (!email) return;

  const name = promptName();

  window.DET.showLoading(true);

  try {
    const response = await fetch(`${DET_CONFIG.apiBase}/payment/initialize`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ plan: planId, email, name }),
    });

    const data = await response.json();

    if (!data.success || !data.authorizationUrl) {
      throw new Error(data.message || 'Failed to initialize payment. Please try again.');
    }

    // Redirect to Paystack payment page
    window.location.href = data.authorizationUrl;

  } catch (err) {
    window.DET.showLoading(false);
    window.DET.showToast(err.message || 'An error occurred. Please try again.', 'error');
    console.error('Payment init error:', err);
  }
}

// Simple email prompt
function promptEmail() {
  const email = prompt('Please enter your email address to continue with payment:');
  if (!email) return null;
  if (!isValidEmail(email)) {
    alert('Please enter a valid email address.');
    return null;
  }
  return email.trim().toLowerCase();
}

function promptName() {
  const name = prompt('Your full name (optional):');
  return name ? name.trim() : 'D.E.T Fx Customer';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
