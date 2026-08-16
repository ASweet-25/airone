import * as React from 'react'
import { Button, Heading, Hr, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { EmailLayout, styles } from './theme'

interface Props {
  email?: string
  siteUrl?: string
}

const Email = ({ siteUrl = 'https://aironecollection.com' }: Props) => (
  <EmailLayout preview="Welcome to Aironé — music for the air." eyebrow="Welcome">
    <Heading style={styles.h1}>Welcome to the air.</Heading>
    <Text style={styles.text}>
      Aironé composes scent the way a record composes sound — tracks, genres, and rooms tuned to a
      mood. You&rsquo;re on the list for new fragrance releases, system drops, and quiet notes on
      scenting a space. Nothing more.
    </Text>

    <Hr style={styles.hr} />

    <Button style={styles.button} href={siteUrl}>
      Explore the Collection
    </Button>

    <Hr style={styles.hr} />

    <Text style={styles.label}>Where to begin</Text>
    <Text style={styles.meta}>
      The Signature Collection — Tracks I through IV, our boutique line.
      <br />
      Essentials — everyday genres: House, Lofi, Soul, Noir, Ambient, Vinyl.
      <br />
      The System — diffusers scaled from a single room to an estate.
    </Text>
    <Text style={styles.meta}>
      Not sure yet? Take the scent quiz at {siteUrl}/scent-quiz.
    </Text>
  </EmailLayout>
)

export const template = {
  component: Email,
  subject: 'Welcome to Aironé',
  displayName: 'Welcome (customer)',
  previewData: { email: 'jane@example.com' },
} satisfies TemplateEntry
