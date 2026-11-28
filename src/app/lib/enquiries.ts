// Sends a message from this website to the CiP team.
//
// It is saved in the CiP Network's database (the staff console's Enquiries inbox) through the server
// function submit_contact_request, which also emails the team. The address and key below are the public
// ones every visitor's browser is given; they allow this one thing and nothing else.
const API_URL = import.meta.env.VITE_CIP_API_URL || "https://fgfxdutafqdhnmznpsdj.supabase.co";
const API_KEY = import.meta.env.VITE_CIP_API_KEY || "sb_publishable_sCQ62qUDNBaK917Mn_udOg_TIsYoFgA";

export type Enquiry = {
  source: "contact_page" | "home_host";
  type: string;
  name: string;
  email: string;
  message?: string;
  organisation?: string;
  location?: string;
  when?: string;
  /** A field no person sees. Left empty by people; filled in by scripts. */
  website?: string;
};

export type EnquiryResult =
  | { status: "sent" }
  /** The server said no, in words meant for the visitor (a missing name, too many messages). */
  | { status: "refused"; message: string }
  /** The server could not be reached. The form falls back to the visitor's own email app. */
  | { status: "unreachable" };

export async function sendEnquiry(e: Enquiry): Promise<EnquiryResult> {
  try {
    const res = await fetch(`${API_URL}/rest/v1/rpc/submit_contact_request`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: API_KEY, Authorization: `Bearer ${API_KEY}` },
      body: JSON.stringify({
        p_source: e.source,
        p_type: e.type,
        p_name: e.name,
        p_email: e.email,
        p_message: e.message || null,
        p_organisation: e.organisation || null,
        p_location: e.location || null,
        p_when: e.when || null,
        p_website: e.website || null,
      }),
    });
    if (res.ok) return { status: "sent" };
    const body = await res.json().catch(() => null);
    // The server's own checks come with a sentence for the visitor; anything else is treated as unreachable.
    if (body && (body.code === "22023" || body.code === "22001") && typeof body.message === "string") {
      return { status: "refused", message: body.message };
    }
    return { status: "unreachable" };
  } catch {
    return { status: "unreachable" };
  }
}
