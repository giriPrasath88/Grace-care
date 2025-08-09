"use server"

export async function submitLead(form: {
  name: string
  email: string
  phone?: string
  service?: string
  message?: string
  referral?: string
}) {
  // Basic validation and honeypot check
  if (!form?.name || !form?.email) return { success: false }
  if (form?.referral) return { success: true } // likely a bot; pretend success

  // Replace with your CRM/email integration of choice.
  console.log("New Grace Care lead:", form)

  // Example: send email via your provider or store in a database here.
  return { success: true }
}
