import type { Meta, StoryObj } from '@storybook/react';
import Card from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'This is my first reusable Card component.',
  },
};

export const WithHeading: Story = {
  args: {
    heading: 'Welcome!',
    children: 'This card has a heading.',
  },
};

export const Profile: Story = {
  args: {
    heading: 'My Profile',
    children: 'Name: Christopher',
  },
};

export const WithoutHeading: Story = {
  args: {
    children: 'This card does not have a heading.',
  },
};

export const WithMultipleElements: Story = {
  args: {
    heading: 'Card with multiple elements',
    children: (
      <>
        <p>This is the first paragraph.</p>
        <p>This is the second paragraph.</p>
        <button>Learn More</button>
      </>
    ),
  },
};

export const Disabled: Story = {
  args: {
    heading: 'Disabled Card',
    children: 'This card is currently disabled.',
    disabled: true,
  },
};
