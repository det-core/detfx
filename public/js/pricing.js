/* =========================================
   D.E.T Fx — Pricing JS
   Renders VIP pricing cards from config
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('pricingCards');
  if (!container) return;
  renderPricingCards(container);
});

function renderPricingCards(container) {
  const plans = DET_CONFIG.plans;
  const order = ['weekly', 'monthly', 'yearly'];

  container.innerHTML = order.map(key => {
    const plan = plans[key];
    return buildCard(plan);
  }).join('');
}

function buildCard(plan) {
  const featuredBadge = plan.featured
    ? `<div class="featured-badge">Best Value</div>`
    : '';

  const features = plan.features.map(f =>
    `<li class="plan-feature">${f}</li>`
  ).join('');

  const btnClass = plan.featured ? 'btn btn-primary btn-full' : 'btn btn-outline btn-full';

  return `
    <div class="pricing-card${plan.featured ? ' featured' : ''} reveal delay-${plan.id === 'weekly' ? '1' : plan.id === 'monthly' ? '2' : '3'}">
      ${featuredBadge}
      <div class="plan-name">${plan.name} Plan</div>
      <div class="plan-desc">${plan.description}</div>
      <div class="plan-price">
        <span class="price-currency">$</span>
        <span class="price-amount">${plan.price}</span>
        <span class="price-period">/ ${plan.period}</span>
      </div>
      <div class="plan-divider"></div>
      <ul class="plan-features">
        ${features}
      </ul>
      <button
        class="${btnClass}"
        onclick="initPayment('${plan.id}')"
        data-plan="${plan.id}"
      >
        Get ${plan.name} Access
      </button>
    </div>
  `;
}
