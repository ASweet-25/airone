import * as React from 'react'
import { Button, Heading, Hr, Text } from '@react-email/components'
import type { TemplateEntry } from './registry'
import { EmailLayout, styles } from './theme'

interface Props {
  email?: string
  siteUrl?: string
}

const Email = ({ siteUrl = 'https://aironecollection.com' }: Props) => (
  <EmailLayout preview="Welcome to Aironé — the art of subtle luxury." eyebrow="Welcome">
    <Heading style={styles.h1}>The art of subtle luxury.</Heading>
    <Text style={styles.text}>
      Aironé makes signature fragrances and the diffusion systems engineered to carry them — from a
      single room to a whole home. You&rsquo;re on the list for new releases, system launches, and
      quiet notes on scenting a space. Nothing more.
    </Text>

    <Hr style={styles.hr} />

    <Button style={styles.button} href={siteUrl}>
      Explore the Collection
    </Button>

    <Hr style={styles.hr} />

    <Text style={styles.label}>Where to begin</Text>
    <Text style={styles.meta}>
      The Signature Line — four fragrance refills, No. 1 through No. 4, in 8 oz and 16 oz.
      <br />
      The System — Essential, Studio, Home, and Estate diffusers, scaled from one room to an estate.
    </Text>
    <Text style={styles.meta}>
      Not sure where to start? Take the scent quiz at {siteUrl}/scent-quiz.
    </Text>
  </EmailLayout>
)

export const template = {
  component: Email,
  subject: 'Welcome to Aironé',
  displayName: 'Welcome (customer)',
  previewData: { email: 'jane@example.com' },
} satisfies TemplateEntry
