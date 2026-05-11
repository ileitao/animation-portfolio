import type { Meta, StoryObj } from '@storybook/react';
import { MagneticButton } from './MagneticButton';

const meta: Meta<typeof MagneticButton> = {
  title: 'GSAP/MagneticButton',
  component: MagneticButton,
  tags: ['autodocs'],
  argTypes: {
    strength: {
      control: { type: 'range', min: 10, max: 100, step: 5 },
      description: 'Cuántos píxeles se desplaza el botón hacia el cursor',
    },
    children: {
      control: 'text',
      description: 'Contenido del botón',
    },
  },
};

export default meta;
type Story = StoryObj<typeof MagneticButton>;

export const Default: Story = {
  args: {
    children: 'Hover me',
    strength: 40,
  },
};

export const Subtle: Story = {
  args: {
    children: 'Subtle',
    strength: 15,
  },
};

export const Strong: Story = {
  args: {
    children: 'Strong pull',
    strength: 80,
  },
};
