import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import { Button, type ButtonColor, type ButtonSize, type ButtonVariant } from './Button'

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Button',
    variant: 'solid',
    color: 'primary',
    size: 'md',
    isLoading: false,
    isRounded: false,
    onClick: fn(),
  },
  argTypes: {
    variant: {
      control: 'inline-radio',
      options: ['solid', 'outline', 'ghost'],
    },
    color: {
      control: 'select',
      options: ['primary', 'neutral', 'success', 'warning', 'danger', 'info'],
    },
    size: {
      control: 'inline-radio',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>




const colors: ButtonColor[] = ['primary', 'neutral', 'success', 'warning', 'danger', 'info']
const sizes: ButtonSize[] = ['sm', 'md', 'lg'];
const variants: ButtonVariant[] = ['solid', 'outline', 'ghost'];

export const Variants: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {variants.map((v) => (
        <Button key={v} {...args} variant={v}>
          {v}
        </Button>
      ))}
    </div>
  ),
}
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {sizes.map((s) => (
        <Button key={s} {...args} size={s}>
          {s}
        </Button>
      ))}
    </div>
  ),
}
/** Every color, shown for the selected variant. */
export const AllColors: Story = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {colors.map((c) => (
        <Button key={c} {...args} color={c}>
          {c}
        </Button>
      ))}
    </div>
  ),
}
export const Loading: Story = { args: { isLoading: true } }
export const Rounded: Story = { args: { isRounded: true } }

export const Disabled: Story = { args: { disabled: true } }