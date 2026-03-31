import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error' | 'question';
export type ToastPlacement =
  | 'top-right'
  | 'top-left'
  | 'top-center'
  | 'bottom-right'
  | 'bottom-left'
  | 'bottom-center';
export type ToastStackInsert = 'front' | 'end';

export type ToastExitAnimation = 'fade' | 'pop';
export type ToastShape = 'rounded' | 'square' | 'pill';

export type ToastActionTone = 'neutral' | 'primary' | 'danger';

export interface ToastAction {
  id: string;
  label: string;
  tone?: ToastActionTone;
  closeOnClick?: boolean;
  onPress?: (toast: ToastItem) => void;
}

export interface ToastColorOverrides {
  background?: string;
  border?: string;
  text?: string;
  icon?: string;
}

export interface ToastThemePalette {
  info: { background: string; border: string; text: string; icon: string };
  success: { background: string; border: string; text: string; icon: string };
  warning: { background: string; border: string; text: string; icon: string };
  error: { background: string; border: string; text: string; icon: string };
  question: { background: string; border: string; text: string; icon: string };
}

export const DEFAULT_TOAST_PALETTE: ToastThemePalette = {
  success: {
    background: 'var(--color-toast-success-bg)',
    border: 'var(--color-toast-success-border)',
    text: 'var(--color-toast-success-text)',
    icon: 'var(--color-toast-success-icon)',
  },
  info: {
    background: 'var(--color-toast-info-bg)',
    border: 'var(--color-toast-info-border)',
    text: 'var(--color-toast-info-text)',
    icon: 'var(--color-toast-info-icon)',
  },
  warning: {
    background: 'var(--color-toast-warning-bg)',
    border: 'var(--color-toast-warning-border)',
    text: 'var(--color-toast-warning-text)',
    icon: 'var(--color-toast-warning-icon)',
  },
  error: {
    background: 'var(--color-toast-error-bg)',
    border: 'var(--color-toast-error-border)',
    text: 'var(--color-toast-error-text)',
    icon: 'var(--color-toast-error-icon)',
  },
  question: {
    background: 'var(--color-toast-question-bg)',
    border: 'var(--color-toast-question-border)',
    text: 'var(--color-toast-question-text)',
    icon: 'var(--color-toast-question-icon)',
  },
};

export const getShapeBorderRadius = (shape?: ToastShape, override?: number | string) => {
  if (override !== undefined) return typeof override === 'number' ? `${override}px` : override;
  if (shape === 'square') return '6px';
  if (shape === 'pill') return '999px';
  return '12px';
};

export interface ToastItem {
  id: string;
  order: number;

  title: string;
  message?: string;
  variant: ToastVariant;
  placement: ToastPlacement;

  dismissible: boolean;
  poppable: boolean;
  durationMs: number;

  stackInsert?: ToastStackInsert;
  appearDelayMs: number;
  animation_appear: boolean;
  animation_cascade: boolean;
  exitAnimation: ToastExitAnimation;
  isExiting: boolean;

  width?: number | string;
  minHeight?: number | string;
  padding?: string;
  shape?: ToastShape;
  borderRadius?: number | string;
  titleFontSize?: number | string;
  bodyFontSize?: number | string;

  actions?: ToastAction[];
  colorOverrides?: ToastColorOverrides;

  onClick?: (toast: ToastItem) => void;
  onAction?: (actionId: string, toast: ToastItem) => void;
}

export type ShowToastInput = Partial<Omit<ToastItem, 'id' | 'order' | 'isExiting'>> & {
  title?: string;
  message?: string;
  variant?: ToastVariant;
};

interface ToastContextValue {
  toasts: ToastItem[];
  showToast: (toast: ShowToastInput) => string;
  setToastDefaults: (defaults: Partial<ShowToastInput> | null) => void;
  dismissToast: (id: string, reason?: 'manual' | 'timeout' | 'action' | 'pop', exitAnimation?: ToastExitAnimation) => void;
  pauseToastAutoDismiss: (id: string) => void;
  resumeToastAutoDismiss: (id: string) => void;
  clearToasts: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const makeId = () => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const c: any = globalThis.crypto;
  if (c?.randomUUID) return c.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

type TimerState = {
  timeoutId?: number;
  remainingMs: number;
  startedAt: number;
};

const EXIT_ANIMATION_MS: Record<ToastExitAnimation, number> = {
  fade: 170,
  pop: 210,
};

export const ToastProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const orderRef = useRef(0);
  const timersRef = useRef<Record<string, TimerState>>({});
  const defaultsRef = useRef<Partial<ShowToastInput> | null>(null);

  const removeToast = useCallback((id: string) => {
    setToasts((current) => current.filter((t) => t.id !== id));
    const timer = timersRef.current[id];
    if (timer?.timeoutId) window.clearTimeout(timer.timeoutId);
    delete timersRef.current[id];
  }, []);

  const dismissToast = useCallback(
    (id: string, reason: 'manual' | 'timeout' | 'action' | 'pop' = 'manual', exitAnimation?: ToastExitAnimation) => {
      setToasts((current) =>
        current.map((t) => {
          if (t.id !== id) return t;
          if (t.isExiting) return t;
          return {
            ...t,
            isExiting: true,
            exitAnimation: exitAnimation ?? (reason === 'pop' ? 'pop' : t.exitAnimation),
          };
        }),
      );

      const toast = toasts.find((t) => t.id === id);
      const ms = EXIT_ANIMATION_MS[exitAnimation ?? toast?.exitAnimation ?? 'fade'];
      window.setTimeout(() => removeToast(id), ms);
    },
    [removeToast, toasts],
  );

  const scheduleTimeout = useCallback(
    (id: string, durationMs: number) => {
      if (durationMs <= 0) return;
      const startedAt = Date.now();
      const timeoutId = window.setTimeout(() => dismissToast(id, 'timeout'), durationMs);
      timersRef.current[id] = { timeoutId, remainingMs: durationMs, startedAt };
    },
    [dismissToast],
  );

  const showToast = useCallback(
    (input: ShowToastInput) => {
      const merged = {
        ...(defaultsRef.current ?? {}),
        ...input,
      } satisfies ShowToastInput;

      const id = makeId();
      const order = ++orderRef.current;
      const durationMs = merged.durationMs ?? 3600;

      const resolvedTitle = merged.title;
      if (!resolvedTitle) {
        throw new Error('showToast requires a title (or set one via ToastViewport defaults).');
      }

      const toast: ToastItem = {
        id,
        order,
        title: resolvedTitle,
        message: merged.message,
        variant: merged.variant ?? 'info',
        placement: merged.placement ?? 'top-right',
        dismissible: merged.dismissible ?? true,
        poppable: merged.poppable ?? true,
        durationMs,
        stackInsert: merged.stackInsert ?? 'front',
        appearDelayMs: merged.appearDelayMs ?? 0,
        animation_appear: merged.animation_appear ?? true,
        animation_cascade: merged.animation_cascade ?? true,
        exitAnimation: merged.exitAnimation ?? 'fade',
        isExiting: false,
        width: merged.width,
        minHeight: merged.minHeight,
        padding: merged.padding,
        shape: merged.shape,
        borderRadius: merged.borderRadius,
        titleFontSize: merged.titleFontSize,
        bodyFontSize: merged.bodyFontSize,
        actions: merged.actions,
        colorOverrides: merged.colorOverrides,
        onClick: merged.onClick,
        onAction: merged.onAction,
      };

      setToasts((current) => [...current, toast]);
      scheduleTimeout(id, durationMs);
      return id;
    },
    [scheduleTimeout],
  );

  const setToastDefaults = useCallback((defaults: Partial<ShowToastInput> | null) => {
    defaultsRef.current = defaults;
  }, []);

  const pauseToastAutoDismiss = useCallback((id: string) => {
    const timer = timersRef.current[id];
    if (!timer?.timeoutId) return;
    window.clearTimeout(timer.timeoutId);
    const elapsed = Date.now() - timer.startedAt;
    timer.timeoutId = undefined;
    timer.remainingMs = Math.max(0, timer.remainingMs - elapsed);
  }, []);

  const resumeToastAutoDismiss = useCallback(
    (id: string) => {
      const timer = timersRef.current[id];
      if (!timer) return;
      if (timer.timeoutId) return;
      if (timer.remainingMs <= 0) return;
      timer.startedAt = Date.now();
      timer.timeoutId = window.setTimeout(() => dismissToast(id, 'timeout'), timer.remainingMs);
    },
    [dismissToast],
  );

  const clearToasts = useCallback(() => {
    Object.values(timersRef.current).forEach((t) => t.timeoutId && window.clearTimeout(t.timeoutId));
    timersRef.current = {};
    setToasts([]);
  }, []);

  const value = useMemo<ToastContextValue>(
    () => ({ toasts, showToast, setToastDefaults, dismissToast, pauseToastAutoDismiss, resumeToastAutoDismiss, clearToasts }),
    [toasts, showToast, setToastDefaults, dismissToast, pauseToastAutoDismiss, resumeToastAutoDismiss, clearToasts],
  );

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within <ToastProvider>.');
  }
  return ctx;
};

