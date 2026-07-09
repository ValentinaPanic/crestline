import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner, type SpinnerVariant, type SpinnerSize } from './Spinner'

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  args: { variant: 'ring', size: 'md', label: 'Loading' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['ring', 'dots'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof Spinner>

export default meta
type Story = StoryObj<typeof meta>

const variants: SpinnerVariant[] = ['ring', 'dots']
const sizes: SpinnerSize[] = ['sm', 'md', 'lg']

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {variants.map((v) => (
        <Spinner key={v} {...args} variant={v} />
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
      {sizes.map((s) => (
        <Spinner key={s} {...args} size={s} />
      ))}
    </div>
  ),
}

/** Color is inherited via currentColor — set it on any ancestor. */
export const InheritsColor: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', color: 'var(--color-primary)' }}>
      <Spinner {...args} variant="ring" />
      <Spinner {...args} variant="dots" />
    </div>
  ),
}
