interface DGLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export default function DGLogo({ variant = 'dark', size = 'md' }: DGLogoProps) {
  const heights = { sm: 44, md: 56, lg: 72 };
  const h = heights[size];

  return (
    <div
      className={`inline-flex items-center rounded-xl overflow-hidden ${
        variant === 'light' ? 'bg-white/10 px-2 py-1' : ''
      }`}
    >
      <img
        src="/WhatsApp_Image_2026-06-14_at_14.00.12_(2).jpeg"
        alt="Dreams Global Group – Follow Your Dreams"
        style={{ height: h, width: 'auto', objectFit: 'contain', display: 'block' }}
      />
    </div>
  );
}
