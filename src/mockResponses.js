// Canned agent output for demo mode (no API key). Shapes match each agent's
// system prompt so the rest of the pipeline and the UI behave as normal.

export function mockResponse(agent, input = {}) {
  switch (agent) {
    case "Intake & Profiling Agent":
      return {
        businessName: input.businessName || "Demo Business",
        industry: input.industry || "General small business",
        stage: input.stage || "Established, looking to grow",
        summary: `${input.businessName || "This business"} offers ${
          input.productsAndServices || "its products and services"
        } and wants to grow beyond its current customer base. (Demo mode: sample output.)`,
        strengths: input.strengths?.length ? input.strengths : ["Strong customer reputation"],
        growthGoals: input.growthGoals?.length ? input.growthGoals : ["Win larger customers"],
        constraints: input.constraints?.length ? input.constraints : ["Limited BD budget"],
        idealPartnerProfile: "Complementary regional firms that can bundle services.",
        idealCustomerProfile: "Mid-market companies needing reliable, fast-turnaround suppliers.",
        idealInvestorProfile: "Community lenders and small-business-focused funds.",
        idealSupplierProfile: "Regional distributors offering volume pricing.",
      };
    case "Market Research Agent":
      return {
        opportunities: [
          { name: "Regional Manufacturing Alliance", category: "partner", rationale: "Shared customer base and referral network.", notes: "Membership-based." },
          { name: "Midwest Design Collective", category: "partner", rationale: "Complementary design services.", notes: "" },
          { name: "Mid-market OEM supplier program", category: "customer", rationale: "Actively diversifying its supplier list.", notes: "Supplier diversity initiative." },
          { name: "Local hospital system procurement", category: "customer", rationale: "Steady recurring demand.", notes: "" },
          { name: "Community Development Financial Institution", category: "investor", rationale: "Lends to small, minority-owned businesses.", notes: "" },
          { name: "SBA 7(a) preferred lender", category: "investor", rationale: "Equipment financing fit.", notes: "" },
          { name: "Regional raw-materials distributor", category: "supplier", rationale: "Volume discounts for steady orders.", notes: "" },
        ],
      };
    case "Opportunity Qualification Agent":
      return {
        qualified: (input.longlist || []).map((o, i) => ({
          name: o.name,
          category: o.category,
          fitScore: 9 - (i % 4),
          feasibilityScore: 8 - (i % 3),
          estimatedValue: ["$250k/yr", "$80k/yr", "$500k loan", "15% cost savings"][i % 4],
          recommendation: i % 3 === 2 ? "watch" : "pursue",
          reasoning: "Strong alignment with stated growth goals (demo output).",
        })),
      };
    case "Outreach Strategy Agent":
      return {
        plans: (input.qualified || [])
          .filter((o) => o.recommendation === "pursue")
          .map((o) => ({
            name: o.name,
            channel: "Warm introduction via a mutual contact, then email",
            valueProposition: `Fast, reliable delivery tailored to ${o.name}'s needs.`,
            suggestedTiming: "Within the next 2 weeks",
            riskNotes: "May have long procurement cycles.",
          })),
      };
    case "Introduction & Matchmaking Agent":
      return {
        introductions: (input.plans || []).map((p) => ({
          name: p.name,
          subject: `Introduction: a partner for ${p.name}`,
          message: `Hi — I'd like to introduce a business that could be a strong fit for ${p.name}. ${p.valueProposition}`,
          callToAction: "Would you be open to a 20-minute call next week?",
          followUpSuggestion: "Follow up after 7 days with a short case study.",
        })),
      };
    case "Relationship Nurture Agent":
      return {
        relationships: (input.introductions || []).map((intro) => ({
          name: intro.name,
          status: "awaiting_response",
          nextStep: "Send a follow-up in 7 days if no reply.",
          followUpMessage: `Just following up on my note about ${intro.name} — happy to share more detail.`,
        })),
      };
    default:
      return {};
  }
}
