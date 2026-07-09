import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge, type BadgeVariant, type BadgeColor, type BadgeSize } from './Badge'

const variants: BadgeVariant[] = ['solid', 'subtle', 'outline']
const colors: BadgeColor[] = ['primary', 'neutral', 'success', 'warning', 'danger', 'info']
const sizes: BadgeSize[] = ['sm', 'md', 'lg']

const row = { display: 'flex', gap: 12, flexWrap: 'wrap' as const, alignItems: 'center' }

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Badge',
    variant: 'subtle',
    color: 'neutral',
    size: 'md',
  },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    color: { control: 'select', options: colors },
    size: { control: 'inline-radio', options: sizes },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      {variants.map((variant) => (
        <Badge key={variant} {...args} variant={variant} color="primary">
          {variant}
        </Badge>
      ))}
    </div>
  ),
}

export const Colors: Story = {
  render: (args) => (
    <div style={row}>
      {colors.map((color) => (
        <Badge key={color} {...args} color={color}>
          {color}
        </Badge>
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      {sizes.map((size) => (
        <Badge key={size} {...args} size={size} color="primary">
          {size}
        </Badge>
      ))}
    </div>
  ),
}
