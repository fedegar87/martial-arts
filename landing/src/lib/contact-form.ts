export type ContactValues = { name: string; school: string; contact: string };
export type ContactField = keyof ContactValues;

export type ContactResult =
  | { kind: "sent" }
  | {
      kind: "error";
      message: string;
      field?: ContactField;
      status: number;
      values: ContactValues;
    };

export const contactSuccessMessage =
  "Richiesta ricevuta. Ti ricontatto per fissare una breve dimostrazione.";

export const contactFields = [
  { name: "name", label: "Nome e cognome", autoComplete: "name", maxLength: 100 },
  { name: "school", label: "Scuola e città", autoComplete: "organization", maxLength: 140 },
  { name: "contact", label: "Email o numero WhatsApp", autoComplete: "off", maxLength: 160 },
] as const;
