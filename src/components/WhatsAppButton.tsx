import React from 'react';
import { MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getContextMessage,
  trackWhatsAppClick,
  WhatsAppContext,
} from '../utils/whatsapp';

interface WhatsAppButtonProps {
  context: WhatsAppContext;
  customMessage?: string;
  label: string;
  variant?: 'gold-noir' | 'noir-gold' | 'outline-gold' | 'subtle-link';
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
  onAfterClick?: () => void;
}

export function WhatsAppButton({
  context,
  customMessage,
  label,
  variant = 'noir-gold',
  size = 'md',
  showIcon = true,
  className = '',
  onAfterClick,
}: WhatsAppButtonProps) {
  const message = getContextMessage(context, customMessage);
  const href = buildWhatsAppUrl(message);

  const handleClick = () => {
    trackWhatsAppClick(context, message);
    onAfterClick?.();
  };

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-xs'
      : size === 'lg'
        ? 'px-7 py-3.5 text-sm'
        : 'px-5 py-2.5 text-xs md:text-sm';

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    'noir-gold':
      'group relative overflow-hidden bg-[#0B0B0B] text-[#E3C569] border border-[#B8923A]/60 hover:text-[#0B0B0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C569]',
    'gold-noir':
      'group relative overflow-hidden bg-gradient-to-r from-[#8A6B1F] via-[#E3C569] to-[#B8923A] text-[#0B0B0B] font-medium border border-[#E3C569]/70 shadow-[0_6px_24px_rgba(184,146,58,0.22)] hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C569]',
    'outline-gold':
      'group relative overflow-hidden bg-transparent text-[#FAF5EC] border border-[#B8923A]/70 hover:text-[#0B0B0B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3C569]',
    'subtle-link':
      'inline-flex items-center gap-2 text-[#8A6B1F] hover:text-[#0B0B0B] underline-offset-4 hover:underline transition-colors',
  };

  if (variant === 'subtle-link') {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`whitespace-nowrap shrink-0 font-medium ${variantClasses[variant]} ${className}`}
      >
        {showIcon && <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />}
        <span>{label}</span>
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full tracking-wide transition-all duration-300 whitespace-nowrap shrink-0 min-h-[40px] ${sizeClasses} ${variantClasses[variant]} ${className}`}
    >
      {/* Gold fill wipe animation on hover for noir-gold and outline-gold */}
      {(variant === 'noir-gold' || variant === 'outline-gold') && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-gradient-to-r from-[#B8923A] via-[#E3C569] to-[#B8923A]"
        />
      )}
      {showIcon && (
        <MessageCircle className="relative z-10 w-4 h-4 shrink-0" aria-hidden="true" />
      )}
      <span className="relative z-10">{label}</span>
    </a>
  );
}
