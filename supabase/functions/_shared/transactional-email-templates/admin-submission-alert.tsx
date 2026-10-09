import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Hr, Html, Preview, Section, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

interface Props {
  kind?: 'application' | 'recommendation' | 'gift' | 'business'
  name?: string
  fields?: { label: string; value: string }[]
}

const TITLES: Record<string, string> = { application: 'New maker application', recommendation: 'New maker suggestion', gift: 'New corporate gift enquiry', business: 'New business enquiry' }

const AdminSubmissionAlert = ({ kind = 'application', name, fields = [] }: Props) => {
  const title = TITLES[kind] ?? TITLES.application
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>{`${title}: ${name || 'Unnamed'}`}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Text style={brand}>BayernOriginal</Text>
          <Heading style={h1}>{title}</Heading>
          <Text style={lead}>{name || 'Unnamed'}</Text>
          <Hr style={hr} />
          {fields.map((f) => (
            <Section key={f.label} style={{ marginBottom: '12px' }}>
              <Text style={label}>{f.label}</Text>
              <Text style={value}>{f.value}</Text>
            </Section>
          ))}
          <Hr style={hr} />
          <Text style={footer}>{kind === 'gift' ? 'Review it in the admin area under Gift Enquiries.' : kind === 'business' ? 'Review it in the admin area under Business Enquiries.' : 'Review it in the admin area under Maker Pipeline.'}</Text>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: AdminSubmissionAlert,
  subject: (d: Record<string, any>) =>
    `${TITLES[d.kind] ?? TITLES.application}: ${d.name || 'Unnamed'}`,
  displayName: 'Admin alert: new maker submission',
  to: 'contact@bayernoriginal.de',
  previewData: {
    kind: 'application',
    name: 'Werkstatt Huber',
    fields: [
      { label: 'Website', value: 'https://example.com' },
      { label: 'Contact', value: 'Anna Huber · anna@example.com' },
    ],
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: '"DM Sans", Arial, sans-serif' }
const container = { padding: '28px 24px', maxWidth: '560px' }
const brand = { color: '#1f4e8c', fontSize: '13px', letterSpacing: '0.08em', textTransform: 'uppercase' as const, margin: '0 0 8px' }
const h1 = { fontFamily: 'Georgia, serif', fontSize: '24px', color: '#1a1a1a', margin: '0 0 4px' }
const lead = { fontSize: '16px', color: '#333333', margin: '0 0 16px' }
const hr = { borderColor: '#e5e5e5', margin: '16px 0' }
const label = { fontSize: '12px', color: '#777777', margin: '0', textTransform: 'uppercase' as const }
const value = { fontSize: '14px', color: '#1a1a1a', margin: '2px 0 0', whiteSpace: 'pre-wrap' as const }
const footer = { fontSize: '13px', color: '#555555' }
