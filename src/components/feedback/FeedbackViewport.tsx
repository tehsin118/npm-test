// FeedbackViewportCore.tsx
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFeedback, DEFAULT_FEEDBACK_PALETTE, getShapeBorderRadius } from './FeedbackContext';
import type {
  FeedbackItem,
  FeedbackThemePalette,
  FeedbackVariant,
  FeedbackTypeOption,
  FeedbackCategoryOption,
} from './FeedbackContext';
import { useToast } from '../toast/ToastContext';
import './feedback.css';

interface FeedbackViewportCoreProps {
  types?: FeedbackTypeOption[];
  categories?: FeedbackCategoryOption[];
  acceptedFileTypes?: string[];
  acceptedMimeTypes?: string[];
  onSubmit?: (data: any) => Promise<void>;
  placement?: 'right-side' | 'top-bar';
  palette?: FeedbackThemePalette;
  maxFileSize?: number;
  showEmailField?: boolean;
}

const acceptedMimeTypes = new Set(['image/png', 'image/jpg', 'image/jpeg']);
const acceptedExtensions = ['.png', '.jpg', '.jpeg'];

const isAcceptedImageFile = (file: File, customExtensions?: string[], customMimeTypes?: string[]): boolean => {
  const lowerName = file.name.toLowerCase();
  const extensions = customExtensions ?? acceptedExtensions;
  const mimeTypes = customMimeTypes ? new Set(customMimeTypes) : acceptedMimeTypes;

  const hasAcceptedExtension = extensions.some((extension) => lowerName.endsWith(extension));
  const hasAcceptedMimeType = mimeTypes.has(file.type.toLowerCase());
  return hasAcceptedExtension || hasAcceptedMimeType;
};

const getVariantIcon = (variant: FeedbackVariant, color: string) => {
  switch (variant) {
    case 'bug': return <span style={{ color }}>🐛</span>;
    case 'suggestion': return <span style={{ color }}>💡</span>;
    case 'question': return <span style={{ color }}>❓</span>;
    case 'improvement': return <span style={{ color }}>⬆️</span>;
    default: return <span style={{ color }}>💬</span>;
  }
};

const resolveFeedbackPalette = (palette: FeedbackThemePalette, feedback: FeedbackItem) => {
  const variantPalette = palette[feedback.type];
  const override = feedback.colorOverrides;

  return {
    background: override?.background ?? variantPalette.background,
    border: override?.border ?? variantPalette.border,
    text: override?.text ?? variantPalette.text,
    icon: override?.icon ?? variantPalette.icon,
  };
};

export const FeedbackViewportCore: React.FC<FeedbackViewportCoreProps> = ({
  types = [
    { value: 'bug', label: 'Bug Report', icon: '🐛' },
    { value: 'suggestion', label: 'Suggestion', icon: '💡' },
    { value: 'question', label: 'Question', icon: '❓' },
    { value: 'improvement', label: 'Improvement', icon: '⬆️' },
  ],
  categories = [
    { value: 'ui', label: 'UI / Design' },
    { value: 'performance', label: 'Performance' },
    { value: 'feature', label: 'Feature Request' },
    { value: 'documentation', label: 'Documentation' },
    { value: 'other', label: 'Other' },
  ],
  acceptedFileTypes = ['.png', '.jpg', '.jpeg'],
  acceptedMimeTypes: customMimeTypes = ['image/png', 'image/jpg', 'image/jpeg'],
  onSubmit,
  placement: forcedPlacement = 'right-side',
  palette = DEFAULT_FEEDBACK_PALETTE,
  maxFileSize = 5242880,
  showEmailField = true,
}) => {
  const { feedbackItem, closeFeedback, submitFeedback, setFeedbackDefaults } = useFeedback();
  const { showToast } = useToast();

  const widgetRef = useRef<HTMLDivElement>(null);

  // ✅ NEW — single source of truth
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const dragStartPos = useRef({ x: 0, y: 0, widgetX: 0, widgetY: 0 });

  useEffect(() => {
    if (feedbackItem) {
      setPosition({
        x: feedbackItem.x ?? window.innerWidth - 420,
        y: feedbackItem.y ?? window.innerHeight - 520,
      });
    }
  }, [feedbackItem]);

  const handleDragStart = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!(e.target as HTMLElement).closest('.feedback-widget__header')) return;

    setIsDragging(true);
    dragStartPos.current = {
      x: e.clientX,
      y: e.clientY,
      widgetX: position.x,
      widgetY: position.y,
    };
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!widgetRef.current) return;

      const deltaX = e.clientX - dragStartPos.current.x;
      const deltaY = e.clientY - dragStartPos.current.y;

      let newX = dragStartPos.current.widgetX + deltaX;
      let newY = dragStartPos.current.widgetY + deltaY;

      newX = Math.max(0, Math.min(newX, window.innerWidth - widgetRef.current.offsetWidth));
      newY = Math.max(0, Math.min(newY, window.innerHeight - widgetRef.current.offsetHeight));

      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => setIsDragging(false);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  if (!feedbackItem) return null;

  const resolvedPalette = resolveFeedbackPalette(palette, feedbackItem);
  const borderRadius = getShapeBorderRadius(feedbackItem.borderRadius);
  return (
    <section
      ref={widgetRef}
      className="feedback-widget"
  style={{
        position: 'fixed',
        left: `${position.x}px`,
        top: `${position.y}px`,
        backgroundColor: resolvedPalette.background,
        borderColor: resolvedPalette.border,
        borderRadius,
        color: resolvedPalette.text,
        zIndex: isDragging ? 10001 : 2000,
      }}      aria-hidden={!feedbackItem.isOpen}
      onMouseDown={handleDragStart}
    >
      <div className="feedback-widget__body">
        <div className="feedback-widget__header feedback-widget__header--draggable">
          <div className="feedback-widget__title">
            <span style={{ marginRight: '8px' }}>
              {getVariantIcon(feedbackItem.type, resolvedPalette.icon)}
            </span>
            Share Feedback
          </div>
          <button
            type="button"
            className="feedback-widget__close-btn"
            style={{ color: resolvedPalette.text }}
            onClick={() => {
              closeFeedback();
              resetForm();
            }}
            aria-label="Close feedback form"
          >
            ✕
          </button>
        </div>

        <form className="feedback-form"  >
          {/* Feedback Type Select */}
          <div className="feedback-form__group">
            <label htmlFor="feedback-type" className="feedback-form__label feedback-form__label--required">
              Feedback Type
            </label>
            <select
              id="feedback-type"
              className="feedback-form__select"
              value={formData.type}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, type: e.target.value as FeedbackVariant }));
                if (errors.type) setErrors((prev) => ({ ...prev, type: '' }));
              }}
              style={{ color: resolvedPalette.text }}
            >
              {types.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.icon} {type.label}
                </option>
              ))}
            </select>
            {errors.type && <p className="feedback-form__error">{errors.type}</p>}
          </div>

          {/* Category Select */}
          <div className="feedback-form__group">
            <label htmlFor="feedback-category" className="feedback-form__label feedback-form__label--required">
              Category
            </label>
            <select
              id="feedback-category"
              className="feedback-form__select"
              value={formData.category}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, category: e.target.value }));
                if (errors.category) setErrors((prev) => ({ ...prev, category: '' }));
              }}
              style={{ color: resolvedPalette.text }}
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
            {errors.category && <p className="feedback-form__error">{errors.category}</p>}
          </div>

          {/* Message Textarea */}
          <div className="feedback-form__group">
            <label htmlFor="feedback-message" className="feedback-form__label feedback-form__label--required">
              Message
            </label>
            <textarea
              id="feedback-message"
              className="feedback-form__textarea"
              value={formData.message}
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, message: e.target.value }));
                if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
              }}
              placeholder="Tell us what you think..."
              style={{ color: resolvedPalette.text }}
            />
            {errors.message && <p className="feedback-form__error">{errors.message}</p>}
          </div>

          {/* Email Input (Optional) */}
          {showEmailField && (
            <div className="feedback-form__group">
              <label htmlFor="feedback-email" className="feedback-form__label">
                Email (Optional)
              </label>
              <input
                id="feedback-email"
                type="email"
                className="feedback-form__input"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="your@email.com"
                style={{ color: resolvedPalette.text }}
              />
            </div>
          )}

          {/* Image Upload */}
          <div className="feedback-form__image-section">
            <label className="feedback-form__label">Screenshot / Image (Optional)</label>
            <input
              ref={imageInputRef}
              type="file"
              accept={acceptedFileTypes.join(',')}
              onChange={(event) => {
                const file = event.target.files?.[0] ?? null;
                applyImageFile(file);
              }}
              className="feedback-form__file-input"
            />
            <div
              className="feedback-form__image-drop-zone"
              tabIndex={0}
              onPaste={handleClipboardImagePaste}
              onClick={() => {
                (event?.currentTarget as HTMLDivElement)?.focus();
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  imageInputRef.current?.click();
                }
              }}
              style={{ borderColor: resolvedPalette.border }}
            >
              {!formData.imageFile ? (
                <div className="feedback-form__image-drop-zone--empty">
                  <div className="feedback-form__image-drop-zone--empty-title">Paste Area</div>
                  <div className="feedback-form__image-drop-zone--empty-hint">
                    Click this box, then press Ctrl+V
                  </div>
                  <div className="feedback-form__image-drop-zone--empty-formats">{acceptedFileTypes.join(', ')}</div>
                </div>
              ) : (
                <div className="feedback-form__image-drop-zone--preview">
                  <img
                    src={previewUrl ?? ''}
                    alt="Feedback attachment preview"
                    className="feedback-form__image-preview"
                  />
                </div>
              )}
            </div>

            <div className="feedback-form__image-actions">
              <button
                type="button"
                onClick={() => imageInputRef.current?.click()}
                className="feedback-form__image-button"
              >
                Choose File
              </button>
              {formData.imageFile && (
                <button
                  type="button"
                  className="feedback-form__image-remove-btn"
                  onClick={clearImageSelection}
                >
                  Remove
                </button>
              )}
            </div>

            {formData.imageFile && (
              <div className="feedback-form__image-info">
                <span className="feedback-form__image-filename">{formData.imageFile.name}</span>
              </div>
            )}

            {errors.image && <p className="feedback-form__error">{errors.image}</p>}
          </div>

          {/* Honeypot Field */}
          <div className="feedback-form__honeypot">
            <label htmlFor="feedback-honeypot">Company</label>
            <input
              id="feedback-honeypot"
              name="company"
              type="text"
              autoComplete="off"
              tabIndex={-1}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="feedback-form__submit"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
          </button>
        </form>
      </div>
    </section>
  );
};

export const FeedbackViewport = FeedbackViewportCore;
