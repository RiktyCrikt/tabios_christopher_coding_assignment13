import type { Meta, StoryObj } from '@storybook/react-vite';
import Text from './Text';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    children: {
      control: 'text',
    },
    as: {
      control: 'select',
      options: ['p', 'span', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large', 'extra-large'],
    },
    weight: {
      control: 'select',
      options: ['normal', 'medium', 'semibold', 'bold'],
    },
    align: {
      control: 'select',
      options: ['left', 'center', 'right', 'justify'],
    },
    color: {
      control: 'color',
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<typeof Text>;

export const Default: Story = {
  args: {
    children: 'This is the default text component.',
  },
};

export const Disabled: Story = {
  args: {
    children: 'This text is currently disabled.',
    disabled: true,
  },
};

export const Sizes: Story = {
  args: {
    children: 'Text size',
  },
  render: (args) => (
    <div>
      <Text {...args} size="small">
        Small text
      </Text>
      <Text {...args} size="medium">
        Medium text
      </Text>
      <Text {...args} size="large">
        Large text
      </Text>
      <Text {...args} size="extra-large">
        Extra large text
      </Text>
    </div>
  ),
};

export const Weights: Story = {
  args: {
    children: 'Text weight',
  },
  render: (args) => (
    <div>
      <Text {...args} weight="normal">
        Normal text
      </Text>
      <Text {...args} weight="medium">
        Medium text
      </Text>
      <Text {...args} weight="semibold">
        Semibold text
      </Text>
      <Text {...args} weight="bold">
        Bold text
      </Text>
    </div>
  ),
};

export const Alignment: Story = {
  args: {
    children: 'Text alignment',
  },
  render: (args) => (
    <div style={{ width: '400px', maxWidth: '100%' }}>
      <Text {...args} align="left">
        Left aligned text
      </Text>
      <Text {...args} align="center">
        Center aligned text
      </Text>
      <Text {...args} align="right">
        Right aligned text
      </Text>
      <Text {...args} align="justify">
        This is an example of justified text. The spacing between words adjusts so that the text
        aligns with both the left and right edges of its container.
      </Text>
    </div>
  ),
};

export const CustomColor: Story = {
  args: {
    children: 'This text has a custom color.',
    color: '#2563eb',
  },
};

export const Headings: Story = {
  args: {
    children: 'Heading',
  },
  render: (args) => (
    <div>
      <Text {...args} as="h1" size="extra-large" weight="bold">
        Heading 1
      </Text>
      <Text {...args} as="h2" size="large" weight="bold">
        Heading 2
      </Text>
      <Text {...args} as="h3" size="medium" weight="semibold">
        Heading 3
      </Text>
    </div>
  ),
};

export const InlineText: Story = {
  args: {
    children: 'highlighted text',
    as: 'span',
    color: '#2563eb',
    weight: 'bold',
  },
  render: (args) => (
    <p>
      This paragraph contains <Text {...args} /> within it.
    </p>
  ),
};

export const DisabledWithLink: Story = {
  args: {
    children: 'Disabled content',
    disabled: true,
  },
  render: (args) => (
    <Text {...args}>
      This is a disabled paragraph with a <a href="https://example.com">link</a>.
    </Text>
  ),
};
