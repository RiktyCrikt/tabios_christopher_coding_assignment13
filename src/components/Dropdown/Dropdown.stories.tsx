import type { Meta, StoryObj } from '@storybook/react-vite';
import Dropdown from './Dropdown';

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Dropdown>;

const sampleOptions = [
  { label: 'Apple', value: 'apple' },
  { label: 'Banana', value: 'banana' },
  { label: 'Orange', value: 'orange' },
];

export const Default: Story = {
  args: {
    label: 'Choose a fruit',
    options: sampleOptions,
    placeholder: 'Select a fruit',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Choose a fruit',
    options: sampleOptions,
    placeholder: 'Dropdown disabled',
    disabled: true,
  },
};

export const WithSelectedValue: Story = {
  args: {
    label: 'Choose a fruit',
    options: sampleOptions,
    value: 'banana',
  },
};

export const WithoutLabel: Story = {
  args: {
    options: sampleOptions,
    placeholder: 'Choose a fruit',
  },
};
