import type { Meta, StoryObj } from '@storybook/nextjs';
import { LoginForm } from './LoginForm';
import { action } from 'storybook/actions';

const meta = {
  title: 'Components/LoginForm',
  component: LoginForm,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onSubmit: {
      action: 'form submitted',
      description: 'Function called when form is submitted',
    },
    onGoogleSignIn: {
      action: 'google sign in',
      description: 'Function called when Google sign in is clicked',
    },
    isLoading: {
      control: 'boolean',
      description: 'Loading state of the form',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
  },
} satisfies Meta<typeof LoginForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    onSubmit: async (email: string, password: string, isSignUp: boolean) => {
      action('form-submit')(email, password, isSignUp);
    },
    onGoogleSignIn: async () => {
      action('google-signin')();
    },
    isLoading: false,
  },
};

export const Loading: Story = {
  args: {
    onSubmit: async (email: string, password: string, isSignUp: boolean) => {
      action('form-submit')(email, password, isSignUp);
    },
    onGoogleSignIn: async () => {
      action('google-signin')();
    },
    isLoading: true,
  },
};

export const WithError: Story = {
  args: {
    onSubmit: async (email: string, password: string, isSignUp: boolean) => {
      action('form-submit')(email, password, isSignUp);
    },
    onGoogleSignIn: async () => {
      action('google-signin')();
    },
    isLoading: false,
    error: 'Invalid email or password. Please try again.',
  },
};

export const NetworkError: Story = {
  args: {
    onSubmit: async (email: string, password: string, isSignUp: boolean) => {
      action('form-submit')(email, password, isSignUp);
    },
    onGoogleSignIn: async () => {
      action('google-signin')();
    },
    isLoading: false,
    error: 'Network error. Please check your connection and try again.',
  },
};