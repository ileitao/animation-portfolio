import type { Meta, StoryObj } from '@storybook/react';
import { TextReveal } from './TextReveal';

const meta: Meta<typeof TextReveal> = {
  title: 'GSAP/TextReveal',
  component: TextReveal,
  tags: ['autodocs'],
  argTypes: {
    text: {
      control: 'text',
      description: 'Texto a animar',
    },
    as: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'p'],
      description: 'Tag HTML que se renderiza',
    },
    duration: {
      control: { type: 'range', min: 0.2, max: 2, step: 0.1 },
      description: 'Duración de la animación por palabra',
    },
    stagger: {
      control: { type: 'range', min: 0.02, max: 0.3, step: 0.01 },
      description: 'Delay entre cada palabra',
    },
    delay: {
      control: { type: 'range', min: 0, max: 2, step: 0.1 },
      description: 'Delay inicial antes de arrancar',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TextReveal>;

export const Default: Story = {
  args: {
    text: 'Animating words into view one by one',
    as: 'h2',
    duration: 0.8,
    stagger: 0.08,
    delay: 0,
  },
};

export const Headline: Story = {
  args: {
    text: 'Creative developer based in Argentina',
    as: 'h1',
    duration: 1,
    stagger: 0.1,
    delay: 0.2,
    className: 'text-5xl font-bold',
  },
};

export const Paragraph: Story = {
  args: {
    text: 'Each word appears with a smooth stagger effect triggered by the scroll position',
    as: 'p',
    duration: 0.6,
    stagger: 0.05,
    delay: 0,
  },
};

export const Slow: Story = {
  args: {
    text: 'Slow and dramatic reveal for impact',
    as: 'h2',
    duration: 1.4,
    stagger: 0.2,
    delay: 0,
  },
};
