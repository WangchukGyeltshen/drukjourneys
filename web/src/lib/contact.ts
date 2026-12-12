/**
 * How visitors reach us. There is no booking on the site, so every trip ends
 * in a WhatsApp message or an email with the trip name already filled in.
 *
 * PLACEHOLDERS: replace both values with the real ones before launch.
 */
export const WHATSAPP_NUMBER = '97500000000' // country code first, digits only
export const CONTACT_EMAIL = 'hello@drukjourneys.example'

/**
 * Where visitors can read the current government visitor fee. The site never
 * states the amount itself, because it changes; it points to the official
 * source instead. OWNER TO CHECK that this is still the Department of
 * Tourism's own site and, if there is one, use its page about the fee.
 */
export const VISITOR_FEE_URL = 'https://www.bhutan.travel'

const GENERAL_MESSAGE = 'Hello DrukJourneys, I would like to plan a trip to Bhutan.'

export function whatsappLink(message: string = GENERAL_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function emailLink(subject: string, body: string): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** The message and email text for one trip, or a general one when no trip is given. */
export function enquiryFor(trip?: { title: string; durationDays: number }) {
  if (!trip) {
    return {
      whatsapp: whatsappLink(),
      email: emailLink('Trip enquiry', `${GENERAL_MESSAGE}\n\nTravel dates:\nNumber of travellers:\n`),
    }
  }
  const line = `Hello DrukJourneys, I am interested in the ${trip.title} (${trip.durationDays} days).`
  return {
    whatsapp: whatsappLink(`${line} Could you tell me more?`),
    email: emailLink(
      `Enquiry: ${trip.title}`,
      `${line}\n\nTravel dates:\nNumber of travellers:\nAnything else we should know:\n`,
    ),
  }
}
