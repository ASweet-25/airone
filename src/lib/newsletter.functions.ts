import { createServerFn } from '@tanstack/react-start'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email().max(200),
  source: z.string().max(60).optional(),
})

export const notifySignup = createServerFn({ method: 'POST' })
  .inputValidator((data: unknown) => schema.parse(data))
  .handler(async ({ data }) => {
    const { notifyTeam } = await import('./email-templates/notify-team')
    await notifyTeam('signup-notification', {
      templateData: { email: data.email, source: data.source ?? 'site' },
      idempotencyKey: `signup-${data.email.toLowerCase()}`,
    })

    // Welcome the subscriber.
    try {
      const { sendTemplateEmail } = await import('./email-templates/send-email')
      await sendTemplateEmail('welcome', data.email, {
        templateData: { email: data.email },
        idempotencyKey: `welcome-${data.email.toLowerCase()}`,
        replyTo: 'info@aironecollection.com',
      })
    } catch (e) {
      console.error('Welcome email failed:', e)
    }
    return { ok: true }
  })
