import type { Meta, StoryObj } from '@storybook/react-vite';
import RadioButton from './RadioButton';

const meta: Meta<typeof RadioButton> = {
  title: 'Components/RadioButton',
  component: RadioButton,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    name: { control: 'text' },
    value: { control: 'text' },
    defaultChecked: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
};

export default meta;

type Story = StoryObj<typeof RadioButton>;

export const Default: Story = {
  args: {
    label: 'Option 1',
    name: 'default-option',
    value: 'option1',
  },
};

export const Selected: Story = {
  args: {
    ...Default.args,
    name: 'selected-option',
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  args: {
    ...Default.args,
    name: 'disabled-option',
    disabled: true,
  },
};

export const DisabledSelected: Story = {
  args: {
    ...Default.args,
    name: 'disabled-selected-option',
    defaultChecked: true,
    disabled: true,
  },
};

export const Group: Story = {
  render: () => (
    <div>
      <RadioButton label="Small" name="size" value="small" />

      <RadioButton label="Medium" name="size" value="medium" defaultChecked />

      <RadioButton label="Large" name="size" value="large" />
    </div>
  ),
};
