import type { Meta, StoryObj } from '@storybook/react';
import { ParallaxImage } from './ParallaxImage';

const meta: Meta<typeof ParallaxImage> = {
  title: 'GSAP/ParallaxImage',
  component: ParallaxImage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Imagen con efecto parallax activado por scroll. La imagen se mueve a menor velocidad que el contenido, creando sensación de profundidad.',
      },
    },
  },
  argTypes: {
    speed: {
      control: { type: 'range', min: 0.1, max: 0.8, step: 0.05 },
      description:
        'Velocidad del parallax. 0 = sin efecto, 0.8 = muy pronunciado',
    },
    height: {
      control: { type: 'range', min: 300, max: 800, step: 50 },
      description: 'Altura del contenedor en píxeles',
    },
    caption: {
      control: 'text',
      description: 'Texto opcional sobre la imagen',
    },
  },
  decorators: [
    (Story) => (
      <div
        style={{
          padding: '100vh 2rem',
          width: '100%',
          maxWidth: '800px',
          margin: '0 auto',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ParallaxImage>;

export const Default: Story = {
  args: {
    speed: 0.4,
    height: 500,
  },
};

export const WithCaption: Story = {
  args: {
    speed: 0.4,
    height: 500,
    caption: 'Patagonia, Argentina — 2024',
  },
};

export const Subtle: Story = {
  args: {
    speed: 0.2,
    height: 400,
  },
};

export const Pronounced: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80',
    speed: 0.6,
    height: 600,
    caption: 'Efecto pronunciado — speed 0.6',
  },
};
