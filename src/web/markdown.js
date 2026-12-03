// Turns a finished report into a shareable Markdown document.

const list = (items) => (items || []).map((i) => `- ${i}`).join("\n") || "_None_";
const cell = (v) => String(v ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");

export function reportToMarkdown(report) {
  const r = report.result || {};
  const p = r.clientProfile || {};
  const out = [];

  out.push(`# Client Growth Report: ${p.businessName || report.title}`);
  out.push(
    `_Prepared ${new Date(report.completedAt || report.createdAt).toDateString()} by ${
      report.createdBy?.name || "the team"
    }_`
  );

  out.push(`## Client profile`);
  out.push(`**Industry:** ${p.industry || "-"}  \n**Stage:** ${p.stage || "-"}`);
  out.push(p.summary || "");
  out.push(`### Strengths\n${list(p.strengths)}`);
  out.push(`### Growth goals\n${list(p.growthGoals)}`);
  out.push(`### Constraints\n${list(p.constraints)}`);
  out.push(
    `### Ideal profiles\n- **Partner:** ${p.idealPartnerProfile || "-"}\n- **Customer:** ${
      p.idealCustomerProfile || "-"
    }\n- **Investor:** ${p.idealInvestorProfile || "-"}\n- **Supplier:** ${p.idealSupplierProfile || "-"}`
  );

  out.push(`## Qualified opportunities`);
  out.push(
    [
      "| Name | Category | Fit | Feasibility | Value | Recommendation |",
      "|---|---|---|---|---|---|",
      ...(r.qualifiedShortlist || []).map(
        (o) =>
          `| ${cell(o.name)} | ${cell(o.category)} | ${cell(o.fitScore)} | ${cell(
            o.feasibilityScore
          )} | ${cell(o.estimatedValue)} | ${cell(o.recommendation)} |`
      ),
    ].join("\n")
  );

  out.push(`## Outreach plans`);
  for (const plan of r.outreachPlans || []) {
    out.push(
      `### ${plan.name}\n- **Channel:** ${plan.channel}\n- **Value proposition:** ${plan.valueProposition}\n- **Timing:** ${plan.suggestedTiming}\n- **Risks:** ${plan.riskNotes}`
    );
  }

  out.push(`## Draft introductions`);
  for (const intro of r.introductions || []) {
    out.push(
      `### ${intro.name}\n**Subject:** ${intro.subject}\n\n${intro.message}\n\n**Call to action:** ${intro.callToAction}  \n**If no reply:** ${intro.followUpSuggestion}`
    );
  }

  out.push(`## Relationship next steps`);
  for (const rel of r.relationships || []) {
    out.push(`- **${rel.name}** (${rel.status}): ${rel.nextStep}`);
  }

  return out.join("\n\n") + "\n";
}
