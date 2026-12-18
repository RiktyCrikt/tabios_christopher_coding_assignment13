import type { Meta, StoryObj } from '@storybook/react-vite';
import Label from './Label';

const meta: Meta<typeof Label> = {
  title: 'Components/Label',
  component: Label,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    required: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: {
    text: 'Username',
  },
};

export const Disabled: Story = {
  args: {
    text: 'Disabled Label',
    disabled: true,
  },
};

export const Required: Story = {
  args: {
    text: 'Email Address',
    required: true,
  },
};

export const Small: Story = {
  args: {
    text: 'Small Label',
    size: 'small',
  },
};

export const Medium: Story = {
  args: {
    text: 'Medium Label',
    size: 'medium',
  },
};

export const Large: Story = {
  args: {
    text: 'Large Label',
    size: 'large',
  },
};

export const WithInput: Story = {
  args: {
    text: 'Username',
    htmlFor: 'username',
  },
  render: (args) => (
    <div>
      <Label {...args} />
      <input id="username" type="text" placeholder="Enter your username" />
    </div>
  ),
};

export const DisabledWithInput: Story = {
  args: {
    text: 'Username',
    htmlFor: 'disabled-username',
    disabled: true,
  },
  render: (args) => (
    <div>
      <Label {...args} />
      <input id="disabled-username" type="text" placeholder="Enter your username" />
    </div>
  ),
};
