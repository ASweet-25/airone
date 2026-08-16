import * as React from 'react'
import { Heading, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { EmailLayout, styles } from './theme'

interface Props {
  email?: string
  source?: string
}

const Email = ({ email, source }: Props) => (
  <EmailLayout
    preview={`New Aironé List signup: ${email ?? ''}`}
    eyebrow="Internal · List Signup"
    footerNote="Internal notification — Aironé List."
  >
    <Heading style={styles.h1}>New subscriber</Heading>
    <Text style={styles.strong}>{email ?? 'unknown address'}</Text>
    <Text style={styles.meta}>Source — {source ?? 'site'}</Text>
  </EmailLayout>
)

export const template = {
  component: Email,
  subject: (data: Record<string, any>) => `New Aironé List signup: ${data['email'] ?? ''}`,
  displayName: 'List signup (internal)',
  previewData: { email: 'jane@example.com', source: 'newsletter popup' },
} satisfies TemplateEntry
