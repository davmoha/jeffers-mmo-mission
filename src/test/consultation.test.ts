import { describe, expect, it } from "vitest";

import { buildConsultationMailto, CONSULTATION_EMAIL } from "@/lib/consultation";

describe("Consultation requests", () => {
  it("addresses every request to the business email in the capability statement", () => {
    const link = buildConsultationMailto({
      name: "Jordan Lee",
      email: "jordan@example.org",
      organization: "Community Program",
      service: "Program evaluation",
      message: "We need a clearer reporting process.",
    });

    expect(link.startsWith(`mailto:${CONSULTATION_EMAIL}?`)).toBe(true);
    expect(CONSULTATION_EMAIL).toBe("jeffersmmoconsulting@gmail.com");
  });

  it("includes the visitor's contact details and requested service in the email draft", () => {
    const link = buildConsultationMailto({
      name: "Jordan Lee",
      email: "jordan@example.org",
      organization: "Community Program",
      service: "Program evaluation",
      message: "We need a clearer reporting process.",
    });

    const decoded = decodeURIComponent(link);
    expect(decoded).toContain("Email: jordan@example.org");
    expect(decoded).toContain("Area of interest: Program evaluation");
    expect(decoded).toContain("We need a clearer reporting process.");
  });
});
