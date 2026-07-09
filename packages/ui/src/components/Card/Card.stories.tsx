import type { Meta, StoryObj } from '@storybook/react-vite'
import { Card, type CardVariant } from './Card'
import { Button } from '../Button/Button'
import { Badge } from '../Badge/Badge'

const variants: CardVariant[] = ['elevated', 'outlined', 'filled']

const row = { display: 'flex', gap: 16, flexWrap: 'wrap' as const, alignItems: 'flex-start' }

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  args: {
    variant: 'elevated',
    isInteractive: false,
    style: { width: 320 },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    isInteractive: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Card>

const sampleContent = (
  <>
    <Card.Header>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        Mountain Pass
        <Badge color="success">Open</Badge>
      </div>
    </Card.Header>
    <Card.Body>
      A scenic route through the Crestline range, best driven at dawn when the fog lifts off the
      valley floor.
    </Card.Body>
    <Card.Footer>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <Button variant="ghost">Details</Button>
        <Button>Reserve</Button>
      </div>
    </Card.Footer>
  </>
)

export const Default: Story = {
  render: (args) => <Card {...args}>{sampleContent}</Card>,
}

export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      {variants.map((variant) => (
        <Card {...args} key={variant} variant={variant} style={{ width: 280 }}>
          <Card.Header>{variant}</Card.Header>
          <Card.Body>Surface style: {variant}.</Card.Body>
        </Card>
      ))}
    </div>
  ),
}

export const Interactive: Story = {
  args: { isInteractive: true },
  render: (args) => (
    <Card {...args} onClick={() => {}}>
      <Card.Header>Clickable card</Card.Header>
      <Card.Body>Hover to lift; tab to it for a focus ring. The whole card is the target.</Card.Body>
    </Card>
  ),
}

export const BodyOnly: Story = {
  render: (args) => (
    <Card {...args}>
      <Card.Body>A card can hold just a body — no header or footer required.</Card.Body>
    </Card>
  ),
}
