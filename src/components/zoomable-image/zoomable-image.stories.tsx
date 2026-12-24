import { type Meta, type StoryObj } from '@storybook/react-vite';
import { docsDescription } from '@/docs/locale';
import { ZoomableImage } from './zoomable-image';

// A wiring scheme stand-in with its own size: an SVG with only a viewBox has no intrinsic size and collapses.
const scheme = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#f4f6f8"/>
  <rect x="60" y="150" width="240" height="200" rx="12" fill="#5cb300"/>
  <text x="180" y="258" font-family="sans-serif" font-size="28" fill="#fff" text-anchor="middle">Controller</text>
  <rect x="500" y="80" width="240" height="120" rx="12" fill="#4a90e2"/>
  <text x="620" y="148" font-family="sans-serif" font-size="24" fill="#fff" text-anchor="middle">Relay module</text>
  <rect x="500" y="300" width="240" height="120" rx="12" fill="#4a90e2"/>
  <text x="620" y="368" font-family="sans-serif" font-size="24" fill="#fff" text-anchor="middle">Sensor</text>
  <path d="M300 220 H400 V140 H500 M400 220 V360 H500" stroke="#333" stroke-width="4" fill="none"/>
  <text x="410" y="250" font-family="sans-serif" font-size="18" fill="#333">RS-485</text>
</svg>`;

const meta = {
  title: 'Components/ZoomableImage',
  component: ZoomableImage,
  args: { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(scheme)}`, alt: 'Wiring scheme' },
  parameters: {
    docs: {
      description: {
        component: docsDescription(
          'A preview that opens the full image in a dialog on click. It takes room only once loaded; a '
          + 'failed image is not rendered.',
          'Превью, по клику открывает полное изображение в диалоге. Занимает место только после загрузки; '
          + 'если изображение не загрузилось, не выводится.',
        ),
      },
    },
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <ZoomableImage {...args} />
    </div>
  ),
} satisfies Meta<typeof ZoomableImage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const BrokenImage: Story = {
  args: { src: 'missing.png', alt: 'Missing image' },
  parameters: {
    docs: {
      description: {
        story: docsDescription(
          'Nothing is rendered when the image fails to load.',
          'Если изображение не загрузилось, ничего не выводится.',
        ),
      },
    },
  },
};
