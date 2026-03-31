import React, { useLayoutEffect, useMemo, useRef } from 'react';
import {
  DEFAULT_TOAST_PALETTE,
  getShapeBorderRadius,
  useToast,
} from './ToastContext';
import type { CSSProperties } from 'react';
import type {
  ToastItem,
  ToastPlacement,
  ToastStackInsert,
  ToastThemePalette,
  ToastVariant,
} from './ToastContext';
import './toast.css';

interface ToastViewportProps {
  topOffset?: number | string;
  rightOffset?: number | string;
  bottomOffset?: number | string;
  leftOffset?: number | string;
  maxStackWidth?: number | string;
  zIndex?: number;
  placement?: ToastPlacement;
  type?: ToastVariant;
  title?: string;
  message?: string;
  durationMs?: number;
  shadow?: string;
}

const placementOrder: ToastPlacement[] = [
  'top-right',
  'top-left',
  'top-center',
  'bottom-right',
  'bottom-left',
  'bottom-center',
];

const toCssSize = (value?: number | string): string | undefined => {
  if (typeof value === 'number') {
    return `${value}px`;
  }
  return value;
};

const getPlacementStyle = (
  placement: ToastPlacement,
  topOffset: number | string,
  rightOffset: number | string,
  bottomOffset: number | string,
  leftOffset: number | string,
  zIndex: number,
): CSSProperties => {
  const baseStyle: CSSProperties = {
    position: 'fixed',
    pointerEvents: 'none',
    display: 'flex',
    flexDirection: placement.startsWith('bottom') ? 'column-reverse' : 'column',
    gap: '10px',
    zIndex,
    width: 'fit-content',
  };

  const top = toCssSize(topOffset);
  const right = toCssSize(rightOffset);
  const bottom = toCssSize(bottomOffset);
  const left = toCssSize(leftOffset);

  switch (placement) {
    case 'top-left':
      return { ...baseStyle, top, left };
    case 'top-center':
      return { ...baseStyle, top, left: '50%', transform: 'translateX(-50%)' };
    case 'bottom-left':
      return { ...baseStyle, bottom, left };
    case 'bottom-center':
      return { ...baseStyle, bottom, left: '50%', transform: 'translateX(-50%)' };
    case 'bottom-right':
      return { ...baseStyle, bottom, right };
    case 'top-right':
    default:
      return { ...baseStyle, top, right };
  }
};

const getVariantIcon = (variant: ToastVariant, color: string) => {
  switch (variant) {
    case 'success':
      return <span aria-hidden="true" style={{ color, fontSize: 16, lineHeight: '18px' }}>✓</span>;
    case 'warning':
      return <span aria-hidden="true" style={{ color, fontSize: 16, lineHeight: '18px' }}>⚠</span>;
    case 'error':
      return <span aria-hidden="true" style={{ color, fontSize: 16, lineHeight: '18px' }}>⨯</span>;
    case 'question':
      return <span aria-hidden="true" style={{ color, fontSize: 16, lineHeight: '18px' }}>?</span>;
    case 'info':
    default:
      return <span aria-hidden="true" style={{ color, fontSize: 16, lineHeight: '18px' }}>i</span>;
  }
};

const resolveToastPalette = (palette: ToastThemePalette, toast: ToastItem) => {
  const variantPalette = palette[toast.variant];
  const override = toast.colorOverrides;

  return {
    background: override?.background ?? variantPalette.background,
    border: override?.border ?? variantPalette.border,
    text: override?.text ?? variantPalette.text,
    icon: override?.icon ?? variantPalette.icon,
  };
};

export const ToastViewport: React.FC<ToastViewportProps> = ({
  topOffset = 96,
  rightOffset = 20,
  bottomOffset = 20,
  leftOffset = 20,
  maxStackWidth = 420,
  zIndex = 2000,
  placement: forcedPlacement,
  type,
  title,
  message,
  durationMs,
  shadow,
}) => {
  const { toasts, setToastDefaults, dismissToast, pauseToastAutoDismiss, resumeToastAutoDismiss } = useToast();
  const toastElementRefs = useRef<Record<string, HTMLElement | null>>({});
  const previousToastRectsRef = useRef<Record<string, DOMRect>>({});
  const cascadeAnimationsRef = useRef<Record<string, Animation>>({});
  const hasMeasuredRef = useRef(false);

  React.useEffect(() => {
    setToastDefaults({
      placement: forcedPlacement,
      variant: type,
      title,
      message,
      durationMs,
    });

    return () => setToastDefaults(null);
  }, [setToastDefaults, forcedPlacement, type, title, message, durationMs]);

  const groupedToasts = useMemo(() => {
    return placementOrder.reduce<Record<ToastPlacement, ToastItem[]>>((accumulator, placement) => {
      const placementToasts = toasts.filter((toast) => toast.placement === placement);
      const activePlacementToasts = placementToasts.filter((toast) => !toast.isExiting);
      const newestToastSource = activePlacementToasts.length ? activePlacementToasts : placementToasts;

      const newestToast = newestToastSource.reduce<ToastItem | undefined>((newest, currentToast) => {
        if (!newest || currentToast.order > newest.order) {
          return currentToast;
        }
        return newest;
      }, undefined);

      const stackInsert: ToastStackInsert = newestToast?.stackInsert ?? 'front';
      const sortByStackInsert = (firstToast: ToastItem, secondToast: ToastItem) => {
        if (stackInsert === 'end') {
          return firstToast.order - secondToast.order;
        }
        return secondToast.order - firstToast.order;
      };

      accumulator[placement] = [...placementToasts].sort(sortByStackInsert);

      return accumulator;
    }, {
      'top-right': [],
      'top-left': [],
      'top-center': [],
      'bottom-right': [],
      'bottom-left': [],
      'bottom-center': [],
    });
  }, [toasts]);

  useLayoutEffect(() => {
    const nextToastRects: Record<string, DOMRect> = {};

    toasts.forEach((toast) => {
      if (!toast.isExiting) {
        return;
      }

      const existingCascadeAnimation = cascadeAnimationsRef.current[toast.id];
      if (existingCascadeAnimation) {
        existingCascadeAnimation.cancel();
        delete cascadeAnimationsRef.current[toast.id];
      }
    });

    toasts.forEach((toast) => {
      const element = toastElementRefs.current[toast.id];
      if (element) {
        nextToastRects[toast.id] = element.getBoundingClientRect();
      }
    });

    if (!hasMeasuredRef.current) {
      previousToastRectsRef.current = nextToastRects;
      hasMeasuredRef.current = true;
      return;
    }

    toasts.forEach((toast) => {
      if (toast.isExiting || !toast.animation_cascade) {
        return;
      }

      const element = toastElementRefs.current[toast.id];
      const previousRect = previousToastRectsRef.current[toast.id];
      const nextRect = nextToastRects[toast.id];

      if (!element || !previousRect || !nextRect) {
        return;
      }

      const deltaY = previousRect.top - nextRect.top;
      if (Math.abs(deltaY) < 0.5) {
        return;
      }

      const previousCascadeAnimation = cascadeAnimationsRef.current[toast.id];
      if (previousCascadeAnimation) {
        previousCascadeAnimation.cancel();
      }

      const cascadeAnimation = element.animate(
        [
          { transform: `translateY(${deltaY}px)` },
          { transform: 'translateY(0)' },
        ],
        {
          duration: 190,
          easing: 'cubic-bezier(0.2, 0.75, 0.2, 1)',
          fill: 'both',
        },
      );

      cascadeAnimationsRef.current[toast.id] = cascadeAnimation;

      const cleanup = () => {
        if (cascadeAnimationsRef.current[toast.id] === cascadeAnimation) {
          delete cascadeAnimationsRef.current[toast.id];
        }
      };

      cascadeAnimation.onfinish = cleanup;
      cascadeAnimation.oncancel = cleanup;
    });

    previousToastRectsRef.current = nextToastRects;
  }, [toasts]);

  React.useEffect(() => {
    return () => {
      Object.values(cascadeAnimationsRef.current).forEach((animation) => animation.cancel());
      cascadeAnimationsRef.current = {};
    };
  }, []);

  return (
    <>
      {(forcedPlacement ? [forcedPlacement] : placementOrder).map((placement) => {
        const placementToasts = forcedPlacement
          ? toasts
          : groupedToasts[placement];
        if (!placementToasts.length) {
          return null;
        }

        return (
          <div
            key={placement}
            style={getPlacementStyle(placement, topOffset, rightOffset, bottomOffset, leftOffset, zIndex)}
          >
            {placementToasts.map((toast) => {
              const palette = resolveToastPalette(DEFAULT_TOAST_PALETTE, toast);
              const actions = toast.actions ?? [];

              return (
                <article
                  key={toast.id}
                  ref={(node) => {
                    if (node) {
                      toastElementRefs.current[toast.id] = node;
                      return;
                    }

                    delete toastElementRefs.current[toast.id];
                    delete previousToastRectsRef.current[toast.id];
                    const cascadeAnimation = cascadeAnimationsRef.current[toast.id];
                    if (cascadeAnimation) {
                      cascadeAnimation.cancel();
                      delete cascadeAnimationsRef.current[toast.id];
                    }
                  }}
                  onClick={() => {
                    toast.onClick?.(toast);
                    if (toast.dismissible && toast.poppable) {
                      dismissToast(toast.id, 'pop', 'pop');
                    }
                  }}
                  onMouseEnter={() => pauseToastAutoDismiss(toast.id)}
                  onMouseLeave={() => resumeToastAutoDismiss(toast.id)}
                  style={{
                    width: toCssSize(toast.width) ?? '360px',
                    minHeight: toCssSize(toast.minHeight) ?? '68px',
                    maxWidth: toCssSize(maxStackWidth) ?? `${maxStackWidth}px`,
                    padding: toast.padding ?? '12px 14px',
                    borderRadius: getShapeBorderRadius(toast.shape, toast.borderRadius),
                    border: `1px solid ${palette.border}`,
                    background: palette.background,
                    color: palette.text,
                    pointerEvents: toast.isExiting ? 'none' : 'auto',
                    cursor: toast.dismissible && toast.poppable ? 'pointer' : 'default',
                    userSelect: 'none',
                    boxShadow: shadow ?? 'var(--shadow-toast, 0 10px 24px rgba(0, 0, 0, 0.28))',
                    animationDelay: !toast.isExiting && toast.animation_appear && toast.appearDelayMs > 0
                      ? `${toast.appearDelayMs}ms`
                      : undefined,
                  }}
                  className={`toast-notification ${
                    toast.isExiting
                      ? toast.exitAnimation === 'pop'
                        ? 'toast-notification-pop-leave'
                        : 'toast-notification-leave'
                      : toast.animation_appear
                        ? 'toast-notification-enter-animated'
                        : 'toast-notification-enter'
                  }`}
                >
                  {/* ── Body row ── */}
                  <div className="toast-notification__body">

                    {/* Icon */}
                    <div className="toast-notification__icon">
                      {getVariantIcon(toast.variant, palette.icon)}
                    </div>

                    {/* Text column */}
                    <div className="toast-notification__content">
                      <p
                        className="toast-notification__title"
                        style={{
                          color: palette.text,
                          fontSize: toCssSize(toast.titleFontSize) ?? '15px',
                        }}
                      >
                        {toast.title}
                      </p>

                      {toast.message && (
                        <p
                          className="toast-notification__message"
                          style={{
                            color: palette.text,
                            fontSize: toCssSize(toast.bodyFontSize) ?? '13px',
                          }}
                        >
                          {toast.message}
                        </p>
                      )}

                      {actions.length > 0 && (
                        <div className="toast-notification__actions">
                          {actions.map((action) => {
                            const isPrimary = action.tone === 'primary';
                            const isDanger = action.tone === 'danger';

                            return (
                              <button
                                key={action.id}
                                type="button"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  toast.onAction?.(action.id, toast);
                                  action.onPress?.(toast);

                                  if (action.closeOnClick !== false) {
                                    dismissToast(toast.id, 'action');
                                  }
                                }}
                                style={{
                                  border: `1px solid ${palette.border}`,
                                  background: isPrimary
                                    ? palette.icon
                                    : isDanger
                                      ? 'rgba(220, 38, 38, 0.18)'
                                      : 'transparent',
                                  color: isPrimary ? '#021025' : palette.text,
                                  borderRadius: '8px',
                                }}
                                className="toast-notification__action-btn"
                              >
                                {action.label}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Dismiss button */}
                    {toast.dismissible && (
                      <button
                        type="button"
                        aria-label="Dismiss toast"
                        onClick={(event) => {
                          event.stopPropagation();
                          dismissToast(toast.id, 'manual');
                        }}
                        className="toast-notification__dismiss-btn"
                        style={{ color: palette.icon }}
                      >
                        <span aria-hidden="true" style={{ fontSize: 18, lineHeight: '18px' }}>×</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        );
      })}
    </>
  );
};
