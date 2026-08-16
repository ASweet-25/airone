import { sendTemplateEmail } from './send-email'
import { TEAM_RECIPIENTS } from './recipients'

/**
 * Server-only. Sends an internal notification template to every team
 * recipient. Failures are logged, never thrown — notifications must not break
 * the flow that triggered them (checkout webhooks, form submits).
 */
export async function notifyTeam(
  templateName: string,
  options: { templateData?: Record<string, any>; idempotencyKey?: string; replyTo?: string } = {},
): Promise<void> {
  await Promise.all(
    TEAM_RECIPIENTS.map(async (to) => {
      try {
        await sendTemplateEmail(templateName, to, {
          ...options,
          idempotencyKey: options.idempotencyKey ? `${options.idempotencyKey}-${to}` : undefined,
        })
      } catch (e) {
        console.error(`Failed to notify ${to} with ${templateName}:`, e)
      }
    }),
  )
}
