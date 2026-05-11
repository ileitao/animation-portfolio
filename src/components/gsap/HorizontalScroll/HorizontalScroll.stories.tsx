import type { Meta, StoryObj } from '@storybook/react';
import { HorizontalScroll } from './HorizontalScroll';
import type { ScrollCard } from './HorizontalScroll';

const meta: Meta<typeof HorizontalScroll> = {
  title: 'GSAP/HorizontalScroll',
  component: HorizontalScroll,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Sección con scroll horizontal activado por scroll vertical. Abrí la story en pantalla completa para verla correctamente.',
      },
    },
  },
  argTypes: {
    speed: {
      control: { type: 'range', min: 0.5, max: 2, step: 0.1 },
      description: 'Velocidad del desplazamiento horizontal',
    },
  },
  decorators: [
    (Story) => (
      <div
        id="scroll-root"
        style={{
          height: '100vh',
          width: '100%',
          overflowY: 'scroll',
          position: 'relative',
        }}
      >
        <Story />
        {/* espacio extra para que haya lugar para scrollear */}
        <div style={{ height: '100vh' }} />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof HorizontalScroll>;

export const Default: Story = {
  args: { speed: 1 },
};

const CUSTOM_CARDS: ScrollCard[] = [
  {
    id: 1,
    title: 'React',
    description: 'Component-driven UI development',
    color: '#61dafb',
  },
  {
    id: 2,
    title: 'TypeScript',
    description: 'Type-safe code at scale',
    color: '#3178c6',
  },
  {
    id: 3,
    title: 'GSAP',
    description: 'Professional-grade animations',
    color: '#88ce02',
  },
  {
    id: 4,
    title: 'Three.js',
    description: '3D graphics in the browser',
    color: '#049ef4',
  },
];

export const CustomCards: Story = {
  args: { speed: 1, cards: CUSTOM_CARDS },
};

export const Fast: Story = {
  args: { speed: 1.5 },
};
