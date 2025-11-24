import type { Meta, StoryObj } from '@storybook/nextjs';
import { TypewriterEffect } from './TypewriterEffect';

const meta = {
  title: 'Components/TypewriterEffect',
  component: TypewriterEffect,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'The text to display with typewriter effect',
    },
    delay: {
      control: { type: 'range', min: 10, max: 200, step: 10 },
      description: 'Delay between characters in milliseconds',
    },
  },
} satisfies Meta<typeof TypewriterEffect>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    text: 'Hello, World!',
    delay: 50,
  },
};

export const FastTyping: Story = {
  args: {
    text: 'This is fast typing!',
    delay: 20,
  },
};

export const SlowTyping: Story = {
  args: {
    text: 'This... is... slow... typing...',
    delay: 150,
  },
};

export const LongText: Story = {
  args: {
    text: 'This is a much longer piece of text that demonstrates how the typewriter effect works with extended content.',
    delay: 30,
  },
};

export const CodeSnippet: Story = {
  args: {
    text: 'const message = "Hello, World!";',
    delay: 40,
  },
};

export const WithSymbols: Story = {
  args: {
    text: '🚀 Launching your app... 💫',
    delay: 60,
  },
};