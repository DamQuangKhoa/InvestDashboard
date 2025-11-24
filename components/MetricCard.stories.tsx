import type { Meta, StoryObj } from '@storybook/nextjs';
import { MetricCard } from './MetricCard';

const meta = {
  title: 'Components/MetricCard',
  component: MetricCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    number: {
      control: 'text',
      description: 'The main metric number to display',
    },
    label: {
      control: 'text',
      description: 'The label describing the metric',
    },
    icon: {
      control: false,
      description: 'Icon component to display',
    },
  },
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

// Mock icon component
const MockIcon = () => (
  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
    <span className="text-white text-sm">📊</span>
  </div>
);

export const Default: Story = {
  args: {
    number: '1,234',
    label: 'Total Users',
    icon: <MockIcon />,
  },
};

export const Revenue: Story = {
  args: {
    number: '$45,678',
    label: 'Monthly Revenue',
    icon: (
      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
        <span className="text-white text-sm">💰</span>
      </div>
    ),
  },
};

export const Growth: Story = {
  args: {
    number: '+23%',
    label: 'Growth Rate',
    icon: (
      <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
        <span className="text-white text-sm">📈</span>
      </div>
    ),
  },
};

export const LargeNumber: Story = {
  args: {
    number: '999,999+',
    label: 'Page Views',
    icon: (
      <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
        <span className="text-white text-sm">👀</span>
      </div>
    ),
  },
};