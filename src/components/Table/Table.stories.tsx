import type { Meta, StoryObj } from '@storybook/react-vite';
import Table from './Table';

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  argTypes: {
    headers: { control: 'object' },
    rows: { control: 'object' },
    footer: { control: 'object' },
    disabled: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof Table>;

export const Default: Story = {
  args: {
    headers: ['Product', 'Quantity', 'Price'],
    rows: [
      ['Keyboard', 1, '$50'],
      ['Mouse', 2, '$40'],
      ['Monitor', 1, '$200'],
    ],
    footer: ['Total', 4, '$290'],
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    disabled: true,
  },
};
