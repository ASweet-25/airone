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
    return { ok: true }
  })
