export const CONSULTATION_EMAIL = "jeffersmmoconsulting@gmail.com";

export interface ConsultationRequest {
  name: string;
  email: string;
  organization: string;
  service: string;
  message: string;
}

export function buildConsultationMailto(request: ConsultationRequest) {
  const subject = `Consultation request from ${request.name}${request.organization ? ` — ${request.organization}` : ""}`;
  const body = [
    `Name: ${request.name}`,
    `Email: ${request.email}`,
    `Organization: ${request.organization || "Not provided"}`,
    `Area of interest: ${request.service}`,
    "",
    "What I would like to improve:",
    request.message,
  ].join("\n");

  return `mailto:${CONSULTATION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
