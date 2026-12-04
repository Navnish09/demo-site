import { data } from "react-router";

type Result = { ok: boolean; error?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CV_EXT = /\.(pdf|docx?)$/i;
const MAX_CV = 5 * 1024 * 1024;

// Same rules the browser applies in interactions.js (errorFor), enforced again on the server.
const FORMS = {
  contact: {
    required: ["name", "company", "email", "message", "consent"],
    email: ["email"],
    url: ["website"],
  },
  careers: {
    required: ["name", "email", "area", "experience", "consent"],
    email: ["email"],
    url: ["linkedin"],
  },
} as const;

function validUrl(v: string) {
  try {
    new URL(/^https?:\/\//i.test(v) ? v : "https://" + v);
    return true;
  } catch {
    return false;
  }
}

function validate(kind: keyof typeof FORMS, form: FormData): string | null {
  const rules = FORMS[kind];
  const str = (k: string) => {
    const v = form.get(k);
    return typeof v === "string" ? v.trim() : "";
  };
  for (const k of rules.required) if (!str(k)) return `Missing ${k}`;
  for (const k of rules.email) if (!EMAIL.test(str(k))) return `Invalid ${k}`;
  for (const k of rules.url) if (str(k) && !validUrl(str(k))) return `Invalid ${k}`;
  if (kind === "careers") {
    const cv = form.get("cv");
    if (cv instanceof File && cv.size > 0) {
      if (cv.size > MAX_CV) return "CV larger than 5 MB";
      if (!CV_EXT.test(cv.name)) return "CV must be PDF, DOC or DOCX";
    }
  }
  return null;
}

// No storage backend yet (the static site simulated success): validate, log, acknowledge.
export async function handleForm(request: Request, kind: keyof typeof FORMS) {
  if (request.method !== "POST") return data<Result>({ ok: false }, { status: 405 });
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin)
    return data<Result>({ ok: false }, { status: 403 });

  const form = await request.formData().catch(() => null);
  if (!form) return data<Result>({ ok: false, error: "Invalid body" }, { status: 400 });
  const error = validate(kind, form);
  if (error) return data<Result>({ ok: false, error }, { status: 400 });

  const payload = Object.fromEntries(
    [...form.entries()].map(([k, v]) => [
      k,
      v instanceof File ? { name: v.name, size: v.size, type: v.type } : v,
    ]),
  );
  console.info(`[Davfin] ${kind} submission`, payload);
  return data<Result>({ ok: true });
}
