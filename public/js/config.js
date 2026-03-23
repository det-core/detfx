// D.E.T Fx — Frontend Public Config
// SAFE TO EXPOSE: No secrets here

const DET_CONFIG = {
  siteName: "D.E.T Fx",
  traderName: "Wealth Fx",
  apiBase: "http://localhost:3000/api", // Change to your backend URL on deployment

  whatsapp: {
    vipContact: "https://wa.me/2347030626048",
    freeGroup: "https://chat.whatsapp.com/CHTykRXaVbQLMezLMZyPdu?mode=gi_t",
    vipGroup: "https://chat.whatsapp.com/IDu26gO9RsWI2JXBC5I3JO?mode=gi_t",
    receiptMessage: encodeURIComponent(
      "Hello Wealth Fx, I have completed payment for D.E.T Fx VIP. Here is my payment reference/receipt: "
    ),
  },

  plans: {
    weekly: {
      id: "weekly",
      name: "Weekly",
      price: 40,
      period: "week",
      description: "Get started with premium daily signals",
      features: [
        "Daily forex & crypto signals",
        "Entry, TP & SL levels",
        "WhatsApp VIP group access",
        "Direct support from Wealth Fx",
        "Market analysis updates",
      ],
    },
    monthly: {
      id: "monthly",
      name: "Monthly",
      price: 100,
      period: "month",
      description: "Most popular — best value per signal",
      features: [
        "Everything in Weekly",
        "Priority signal delivery",
        "Weekly market outlook",
        "Trade review & feedback",
        "Risk management guidance",
        "30-day full access",
      ],
      featured: true,
    },
    yearly: {
      id: "yearly",
      name: "Yearly",
      price: 800,
      period: "year",
      description: "Full-year elite access at the lowest rate",
      features: [
        "Everything in Monthly",
        "Lowest rate per signal",
        "365-day uninterrupted access",
        "Exclusive yearly member badge",
        "Direct 1-on-1 check-ins",
        "Early access to new strategies",
      ],
    },
  },
};
