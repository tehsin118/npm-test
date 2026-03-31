import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';

export type FeedbackVariant = 'bug' | 'suggestion' | 'question' | 'improvement';
export type FeedbackPlacement = 'top-left' | 'top-center' | 'top-right' | 'left-center' | 'center' | 'right-center' | 'bottom-left' | 'bottom-center' | 'bottom-right';

export interface FeedbackColorOverrides {
  background?: string;
  border?: string;
  text?: string;
  icon?: string;
}

export interface FeedbackThemePalette {
  bug: { background: string; border: string; text: string; icon: string };
  suggestion: { background: string; border: string; text: string; icon: string };
  question: { background: string; border: string; text: string; icon: string };
  improvement: { background: string; border: string; text: string; icon: string };
}

export const DEFAULT_FEEDBACK_PALETTE: FeedbackThemePalette = {
  bug: {
    background: 'var(--color-feedback-bug-bg)',
    border: 'var(--color-feedback-bug-border)',
    text: 'var(--color-feedback-bug-text)',
    icon: 'var(--color-feedback-bug-icon)',
  },
  suggestion: {
    background: 'var(--color-feedback-suggestion-bg)',
    border: 'var(--color-feedback-suggestion-border)',
    text: 'var(--color-feedback-suggestion-text)',
    icon: 'var(--color-feedback-suggestion-icon)',
  },
  question: {
    background: 'var(--color-feedback-question-bg)',
    border: 'var(--color-feedback-question-border)',
    text: 'var(--color-feedback-question-text)',
    icon: 'var(--color-feedback-question-icon)',
  },
  improvement: {
    background: 'var(--color-feedback-improvement-bg)',
    border: 'var(--color-feedback-improvement-border)',
    text: 'var(--color-feedback-improvement-text)',
    icon: 'var(--color-feedback-improvement-icon)',
  },
};

export const getShapeBorderRadius = (borderRadius?: number | string) => {
  if (borderRadius !== undefined) {
    return typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius;
  }
  return '12px';
};

export interface FeedbackTypeOption {
  value: FeedbackVariant;
  label: string;
  icon?: string;
}

export interface FeedbackCategoryOption {
  value: string;
  label: string;
}

export interface FeedbackFormData {
  id: string;
  type: FeedbackVariant;
  category: string;
  message: string;
  email?: string;
  imageFile?: File;
  createdAt: number;
  sourcePath: string;
}

export interface FeedbackItem {
  id: string;
  type: FeedbackVariant;
  category: string;
  message: string;
  email?: string;
  imageFile?: File;
  placement: FeedbackPlacement;
  isOpen: boolean;
  colorOverrides?: FeedbackColorOverrides;
  borderRadius?: number | string;
  x: number;  // Horizontal position from left
  y: number;  // Vertical position from top
  isDragging?: boolean;
}

export interface ShowFeedbackInput {
  type?: FeedbackVariant;
  category?: string;
  message?: string;
  email?: string;
  imageFile?: File;
  placement?: FeedbackPlacement;
  colorOverrides?: FeedbackColorOverrides;
  borderRadius?: number | string;
  x?: number;
  y?: number;
}

const getDefaultPosition = (placement: FeedbackPlacement): { x: number; y: number } => {
  const offset = 20;
  const width = 350;
  const height = 400;

  switch (placement) {
    case 'top-left':
      return { x: offset, y: offset };
    case 'top-center':
      return { x: window.innerWidth / 2 - width / 2, y: offset };
    case 'top-right':
      return { x: window.innerWidth - width - offset, y: offset };
    case 'left-center':
      return { x: offset, y: window.innerHeight / 2 - height / 2 };
    case 'center':
      return { x: window.innerWidth / 2 - width / 2, y: window.innerHeight / 2 - height / 2 };
    case 'right-center':
      return { x: window.innerWidth - width - offset, y: window.innerHeight / 2 - height / 2 };
    case 'bottom-left':
      return { x: offset, y: window.innerHeight - height - offset };
    case 'bottom-center':
      return { x: window.innerWidth / 2 - width / 2, y: window.innerHeight - height - offset };
    case 'bottom-right':
      return { x: window.innerWidth - width - offset, y: window.innerHeight - height - offset };
    default:
      return { x: offset, y: offset };
  }
};

interface FeedbackContextType {
  feedbackItem: FeedbackItem | null;
  openFeedback: (input: ShowFeedbackInput) => void;
  closeFeedback: () => void;
  submitFeedback: (data: FeedbackFormData) => Promise<void>;
  setFeedbackDefaults: (defaults: Partial<ShowFeedbackInput> | null) => void;
}

const FeedbackContext = createContext<FeedbackContextType | undefined>(undefined);

export interface FeedbackProviderProps {
  children: React.ReactNode;
  onSubmit?: (data: FeedbackFormData) => Promise<void>;
  defaultPlacement?: FeedbackPlacement;
  palette?: FeedbackThemePalette;
}

export const FeedbackProvider: React.FC<FeedbackProviderProps> = ({
  children,
  onSubmit,
  defaultPlacement = 'bottom-right',
  palette: _palette = DEFAULT_FEEDBACK_PALETTE,
}) => {
  const [feedbackItem, setFeedbackItem] = useState<FeedbackItem | null>(null);
  const [defaults, setDefaults] = useState<Partial<ShowFeedbackInput> | null>(null);
  const counterRef = useRef(0);

  const openFeedback = useCallback(
    (input: ShowFeedbackInput) => {
      const id = `feedback-${++counterRef.current}`;
      const placement = input.placement ?? defaults?.placement ?? defaultPlacement;
      const defaultPos = getDefaultPosition(placement);

      setFeedbackItem({
        id,
        type: input.type ?? (defaults?.type as FeedbackVariant) ?? 'suggestion',
        category: input.category ?? (defaults?.category as string) ?? '',
        message: input.message ?? (defaults?.message as string) ?? '',
        email: input.email ?? defaults?.email,
        imageFile: input.imageFile,
        placement,
        isOpen: true,
        colorOverrides: input.colorOverrides ?? defaults?.colorOverrides,
        borderRadius: input.borderRadius ?? defaults?.borderRadius,
        x: input.x ?? defaults?.x ?? defaultPos.x,
        y: input.y ?? defaults?.y ?? defaultPos.y,
      });
    },
    [defaults, defaultPlacement]
  );

  const closeFeedback = useCallback(() => {
    setFeedbackItem((prevItem) =>
      prevItem ? { ...prevItem, isOpen: false } : null
    );
  }, []);

  const submitFeedback = useCallback(
    async (data: FeedbackFormData) => {
      if (onSubmit) {
        await onSubmit(data);
      }
    },
    [onSubmit]
  );

  const setFeedbackDefaults = useCallback((defaults: Partial<ShowFeedbackInput> | null) => {
    setDefaults(defaults);
  }, []);

  const value: FeedbackContextType = useMemo(
    () => ({
      feedbackItem,
      openFeedback,
      closeFeedback,
      submitFeedback,
      setFeedbackDefaults,
    }),
    [feedbackItem, openFeedback, closeFeedback, submitFeedback, setFeedbackDefaults]
  );

  return (
    <FeedbackContext.Provider value={value}>
      {children}
    </FeedbackContext.Provider>
  );
};

export const useFeedback = (): FeedbackContextType => {
  const context = useContext(FeedbackContext);
  if (!context) {
    throw new Error('useFeedback must be used within a FeedbackProvider');
  }
  return context;
};
