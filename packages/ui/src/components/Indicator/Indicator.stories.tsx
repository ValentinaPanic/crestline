import type { Meta, StoryObj } from '@storybook/react-vite'
import { Indicator, type IndicatorPlacement } from './Indicator'
import { Button } from '../Button/Button'

const placements: IndicatorPlacement[] = ['top-right', 'top-left', 'bottom-right', 'bottom-left']

const row = { display: 'flex', gap: 32, flexWrap: 'wrap' as const, alignItems: 'center' }

const meta: Meta<typeof Indicator> = {
  title: 'Components/Indicator',
  component: Indicator,
  tags: ['autodocs'],
  args: {
    content: 8,
    color: 'danger',
    placement: 'top-right',
    children: <Button>Inbox</Button>,
  },
  argTypes: {
    color: { control: 'select', options: ['primary', 'neutral', 'success', 'warning', 'danger', 'info'] },
    placement: { control: 'inline-radio', options: placements },
  },
}

export default meta
type Story = StoryObj<typeof Indicator>

export const Count: Story = {}

export const Dot: Story = {
  args: { isDot: true, children: <Button>Notifications</Button> },
}

export const Capped: Story = {
  args: { content: 250, max: 99 },
}

export const Placements: Story = {
  render: (args) => (
    <div style={row}>
      {placements.map((placement) => (
        <Indicator key={placement} {...args} placement={placement}>
          <Button>{placement}</Button>
        </Indicator>
      ))}
    </div>
  ),
}
