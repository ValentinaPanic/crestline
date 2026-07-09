import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn } from 'storybook/test'
import {
  TextField,
  type TextFieldVariant,
  type TextFieldState,
  type TextFieldSize,
} from './TextField'

const variants: TextFieldVariant[] = ['outline', 'filled', 'flushed']
const states: TextFieldState[] = ['default', 'error', 'success']
const sizes: TextFieldSize[] = ['sm', 'md', 'lg']

const row = { display: 'flex', gap: 12, flexWrap: 'wrap' as const, alignItems: 'flex-end' }

const meta: Meta<typeof TextField> = {
  title: 'Components/TextField',
  component: TextField,
  tags: ['autodocs'],
  args: {
    label: 'Email',
    placeholder: 'you@example.com',
    variant: 'outline',
    state: 'default',
    size: 'md',
    onChange: fn(),
  },
  argTypes: {
    variant: { control: 'inline-radio', options: variants },
    state: { control: 'inline-radio', options: states },
    size: { control: 'inline-radio', options: sizes },
  },
}

export default meta
type Story = StoryObj<typeof TextField>

export const Default: Story = {}

export const Variants: Story = {
  render: (args) => (
    <div style={row}>
      {variants.map((variant) => (
        <TextField key={variant} {...args} variant={variant} label={variant} />
      ))}
    </div>
  ),
}

export const States: Story = {
  render: (args) => (
    <div style={row}>
      {states.map((state) => (
        <TextField
          key={state}
          {...args}
          state={state}
          label={state}
          helperText={state === 'default' ? "We'll never share it." : `This field is ${state}.`}
        />
      ))}
    </div>
  ),
}

export const Sizes: Story = {
  render: (args) => (
    <div style={row}>
      {sizes.map((size) => (
        <TextField key={size} {...args} size={size} label={size} />
      ))}
    </div>
  ),
}

export const WithHelperText: Story = {
  args: { helperText: "We'll never share your email." },
}

export const Required: Story = {
  args: { required: true },
}

export const Disabled: Story = {
  args: { disabled: true, value: 'cannot edit' },
}
