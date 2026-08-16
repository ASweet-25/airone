import type { ComponentType } from 'react'
import { template as orderNotification } from './order-notification'
import { template as signupNotification } from './signup-notification'
import { template as orderConfirmation } from './order-confirmation'
import { template as shippingNotification } from './shipping-notification'
import { template as welcome } from './welcome'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: Record<string, any>) => string)
  displayName?: string
  previewData?: Record<string, any>
  /** Fixed recipient — overrides caller-provided recipientEmail when set. */
  to?: string
}

/**
 * Template registry — maps template names to their React Email components.
 */
export const TEMPLATES: Record<string, TemplateEntry> = {
  'order-notification': orderNotification,
  'signup-notification': signupNotification,
  'order-confirmation': orderConfirmation,
  'shipping-notification': shippingNotification,
  'welcome': welcome,
}
