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

export const contactFields = [
  { name: "name", autoComplete: "name", maxLength: 100 },
  { name: "school", autoComplete: "organization", maxLength: 140 },
  { name: "contact", autoComplete: "off", maxLength: 160 },
] as const;
