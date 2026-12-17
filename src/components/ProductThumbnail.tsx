import type { ProductVisualKind } from '../types/workspace';

interface ProductThumbnailProps {
  kind: ProductVisualKind;
  alt: string;
}

export function ProductThumbnail({ kind, alt }: ProductThumbnailProps) {
  const renderArtwork = () => {
    switch (kind) {
      case 'lemon-water':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#f7f5eb" />
            <path d="M9 7h14l-1.5 19a2 2 0 0 1-2 1.8h-7a2 2 0 0 1-2-1.8L9 7z" fill="#fde68a" stroke="#d97706" strokeWidth="1" />
            <circle cx="16" cy="14" r="4.5" fill="#facc15" stroke="#ca8a04" strokeWidth="0.9" />
            <circle cx="16" cy="14" r="2.2" fill="#fef9c3" />
            <rect x="11.5" y="19" width="3.5" height="3.5" rx="0.6" fill="#ffffff" fillOpacity="0.7" />
            <rect x="17" y="18" width="3.2" height="3.2" rx="0.6" fill="#ffffff" fillOpacity="0.65" />
            <path d="M18 3l-2 9" stroke="#169d71" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        );
      case 'lemon-tea':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#f4efe6" />
            <path d="M8.5 8h15l-1.6 18a2 2 0 0 1-2 1.8h-7.8a2 2 0 0 1-2-1.8L8.5 8z" fill="#d97706" />
            <path d="M9.5 10h13l-0.4 4h-12.2z" fill="#f59e0b" />
            <circle cx="13.5" cy="14.5" r="3.5" fill="#fde047" />
            <circle cx="18.5" cy="16.5" r="3.2" fill="#facc15" />
            <path d="M20 4l-3 9" stroke="#78350f" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        );
      case 'milk-tea':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#eef4f6" />
            <path d="M9 8h14l-1.6 18a2 2 0 0 1-2 1.8h-6.8a2 2 0 0 1-2-1.8L9 8z" fill="#d6b48c" />
            <path d="M9 8h14l-0.5 4h-13z" fill="#ffffff" />
            <circle cx="13" cy="23" r="1.4" fill="#451a03" />
            <circle cx="16.5" cy="24" r="1.4" fill="#451a03" />
            <circle cx="19.5" cy="22.5" r="1.4" fill="#451a03" />
            <path d="M16 3v7" stroke="#0f172a" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        );
      case 'yuanyang':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#f3f4f6" />
            <ellipse cx="16" cy="22" rx="10" ry="4" fill="#e5e7eb" />
            <path d="M9 11h14v7a7 7 0 0 1-14 0v-7z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
            <ellipse cx="16" cy="11.5" rx="6" ry="2.3" fill="#92400e" />
            <path d="M23 13h2.2a1.8 1.8 0 0 1 0 3.6H23" fill="none" stroke="#cbd5e1" strokeWidth="1.2" />
          </svg>
        );
      case 'cola':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#fafafa" />
            <rect x="11" y="5" width="10" height="22" rx="2" fill="#dc2626" />
            <rect x="11.5" y="4.2" width="9" height="1.5" rx="0.6" fill="#cbd5e1" />
            <rect x="11.5" y="26.2" width="9" height="1.5" rx="0.6" fill="#cbd5e1" />
            <path d="M11 14c3-2 7 2 10 0v3c-3 2-7-2-10 0z" fill="#ffffff" fillOpacity="0.9" />
          </svg>
        );
      case 'spicy-noodle':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#f9f5ef" />
            <circle cx="16" cy="16" r="11" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
            <circle cx="16" cy="16" r="8.5" fill="#ea580c" />
            <path d="M10 15c2-2 4 2 6 0s4 2 6 0" fill="none" stroke="#fde68a" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M11 18c2-1.5 3.5 1.5 5.5 0s3.5 1.5 5 0" fill="none" stroke="#fef08a" strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="14" cy="12.5" r="2" fill="#7c2d12" />
            <circle cx="19" cy="13" r="1.5" fill="#16a34a" />
          </svg>
        );
      case 'beef-noodle':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#f4f2ed" />
            <circle cx="16" cy="16" r="11" fill="#ffffff" stroke="#d6d3d1" strokeWidth="1" />
            <circle cx="16" cy="16" r="8.5" fill="#f59e0b" fillOpacity="0.7" />
            <path d="M10 15c2-1.5 4 1.5 6 0s4 1.5 6 0" fill="none" stroke="#fef3c7" strokeWidth="1.6" strokeLinecap="round" />
            <ellipse cx="14" cy="13" rx="2.6" ry="1.8" fill="#78350f" />
            <ellipse cx="19" cy="18" rx="2.2" ry="1.5" fill="#92400e" />
            <circle cx="19.5" cy="12.5" r="1.4" fill="#22c55e" />
          </svg>
        );
      case 'char-siu':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#f5f5f4" />
            <circle cx="16" cy="16" r="11" fill="#ffffff" stroke="#d4d4d8" strokeWidth="1" />
            <circle cx="14" cy="17" r="5" fill="#fafaf9" />
            <rect x="14" y="10" width="8" height="4" rx="1.5" fill="#b91c1c" />
            <rect x="13" y="15" width="8" height="3.5" rx="1.5" fill="#991b1b" />
            <circle cx="10.5" cy="13" r="2.2" fill="#16a34a" />
          </svg>
        );
      case 'roast-duck':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#f5f5f4" />
            <circle cx="16" cy="16" r="11" fill="#ffffff" stroke="#d4d4d8" strokeWidth="1" />
            <ellipse cx="17" cy="15" rx="5.5" ry="4" fill="#92400e" />
            <ellipse cx="17.5" cy="14" rx="4" ry="2.2" fill="#b45309" />
            <circle cx="11" cy="18" r="3" fill="#f5f5f4" />
            <circle cx="11.5" cy="11.5" r="2" fill="#22c55e" />
          </svg>
        );
      case 'roast-goose':
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#f5f5f4" />
            <circle cx="16" cy="16" r="11" fill="#ffffff" stroke="#d4d4d8" strokeWidth="1" />
            <ellipse cx="16" cy="15" rx="6" ry="4.5" fill="#78350f" />
            <path d="M12 15h8" stroke="#d97706" strokeWidth="1.2" />
            <circle cx="11" cy="20" r="2.2" fill="#16a34a" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 32 32" className="w-full h-full" aria-hidden="true">
            <rect width="32" height="32" fill="#f3f5f7" />
            <circle cx="16" cy="16" r="9.5" fill="#ffffff" stroke="#d9d9d9" strokeWidth="1" />
            <circle cx="16" cy="16" r="5" fill="#e9f6f0" stroke="#169d71" strokeWidth="1" />
          </svg>
        );
    }
  };

  return (
    <div
      role="img"
      aria-label={alt}
      className="w-8 h-8 rounded-[3px] border border-[#f0f0f0] overflow-hidden inline-flex items-center justify-center bg-white shrink-0"
    >
      {renderArtwork()}
    </div>
  );
}
