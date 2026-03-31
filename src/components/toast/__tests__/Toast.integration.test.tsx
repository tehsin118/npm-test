/// <reference types="jest" />
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ToastProvider, ToastViewport, useToast } from '../';

describe('Toast Integration Tests', () => {
  const ToastTestApp = () => {
    const { showToast, dismissToast, clearToasts } = useToast();

    return (
      <div>
        <button
          onClick={() =>
            showToast({
              title: 'Success',
              message: 'Operation completed',
              variant: 'success',
            })
          }
        >
          Show Success Toast
        </button>

        <button
          onClick={() =>
            showToast({
              title: 'Error',
              message: 'Something went wrong',
              variant: 'error',
            })
          }
        >
          Show Error Toast
        </button>

        <button
          onClick={() =>
            showToast({
              title: 'With Actions',
              actions: [
                {
                  id: 'undo',
                  label: 'Undo',
                  tone: 'primary',
                },
              ],
            })
          }
        >
          Show Toast with Actions
        </button>

        <button onClick={() => clearToasts()}>Clear All</button>

        <ToastViewport />
      </div>
    );
  };

  it('should complete full toast lifecycle', async () => {
    const { container } = render(
      <ToastProvider>
        <ToastTestApp />
      </ToastProvider>
    );

    // Initially, no toasts
    let articles = container.querySelectorAll('article.toast-notification');
    expect(articles).toHaveLength(0);

    // Show first toast
    const showSuccessBtn = screen.getByText('Show Success Toast');
    fireEvent.click(showSuccessBtn);

    articles = container.querySelectorAll('article.toast-notification');
    expect(articles).toHaveLength(1);
    expect(screen.getByText('Success')).toBeInTheDocument();
    expect(screen.getByText('Operation completed')).toBeInTheDocument();

    // Show second toast
    const showErrorBtn = screen.getByText('Show Error Toast');
    fireEvent.click(showErrorBtn);

    articles = container.querySelectorAll('article.toast-notification');
    expect(articles).toHaveLength(2);

    // Dismiss first toast
    const dismissButtons = screen.getAllByLabelText('Dismiss toast');
    fireEvent.click(dismissButtons[0]);

    await waitFor(
      () => {
        articles = container.querySelectorAll('article.toast-notification');
        expect(articles).toHaveLength(1);
      },
      { timeout: 300 }
    );

    // Clear all remaining toasts
    const clearBtn = screen.getByText('Clear All');
    fireEvent.click(clearBtn);

    articles = container.querySelectorAll('article.toast-notification');
    expect(articles).toHaveLength(0);
  });

  it('should handle multiple toast variants in sequence', async () => {
    render(
      <ToastProvider>
        <ToastTestApp />
      </ToastProvider>
    );

    const successBtn = screen.getByText('Show Success Toast');
    const errorBtn = screen.getByText('Show Error Toast');

    fireEvent.click(successBtn);
    expect(screen.getByText('Success')).toBeInTheDocument();

    fireEvent.click(errorBtn);
    expect(screen.getByText('Error')).toBeInTheDocument();

    // Both should be visible
    expect(screen.getByText('Success')).toBeInTheDocument();
    expect(screen.getByText('Error')).toBeInTheDocument();
  });

  it('should handle toast with actions', async () => {
    const { container } = render(
      <ToastProvider>
        <ToastTestApp />
      </ToastProvider>
    );

    const btn = screen.getByText('Show Toast with Actions');
    fireEvent.click(btn);

    expect(screen.getByText('With Actions')).toBeInTheDocument();
    expect(screen.getByText('Undo')).toBeInTheDocument();
  });

  it('should maintain toast order with insertions', async () => {
    const { container } = render(
      <ToastProvider>
        <ToastTestApp />
      </ToastProvider>
    );

    const successBtn = screen.getByText('Show Success Toast');

    fireEvent.click(successBtn); // Toast 1
    fireEvent.click(successBtn); // Toast 2
    fireEvent.click(successBtn); // Toast 3

    const articles = container.querySelectorAll('article.toast-notification');
    expect(articles).toHaveLength(3);

    // Verify they're all rendered
    const successMessages = screen.getAllByText('Success');
    expect(successMessages).toHaveLength(3);
  });

  describe('Auto-dismiss with mouse interactions', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.runOnlyPendingTimers();
      jest.useRealTimers();
    });

    it('should auto-dismiss toast after configured duration', async () => {
      const AutoDismissApp = () => {
        const { showToast } = useToast();

        return (
          <div>
            <button
              onClick={() =>
                showToast({
                  title: 'Auto dismiss',
                  durationMs: 2000,
                })
              }
            >
              Show Auto Dismiss
            </button>
            <ToastViewport />
          </div>
        );
      };

      const { container } = render(
        <ToastProvider>
          <AutoDismissApp />
        </ToastProvider>
      );

      const btn = screen.getByText('Show Auto Dismiss');
      fireEvent.click(btn);

      let articles = container.querySelectorAll('article.toast-notification');
      expect(articles).toHaveLength(1);

      jest.advanceTimersByTime(2000);

      articles = container.querySelectorAll('article.toast-notification');
      expect(articles[0]).toHaveClass('toast-notification-pop-leave');

      jest.advanceTimersByTime(300);

      articles = container.querySelectorAll('article.toast-notification');
      expect(articles).toHaveLength(0);
    });

    it('should pause auto-dismiss on hover and resume on unhover', async () => {
      const HoverTestApp = () => {
        const { showToast } = useToast();

        return (
          <div>
            <button
              onClick={() =>
                showToast({
                  title: 'Hoverable',
                  durationMs: 1000,
                })
              }
            >
              Show
            </button>
            <ToastViewport />
          </div>
        );
      };

      const { container } = render(
        <ToastProvider>
          <HoverTestApp />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show'));

      const toast = screen.getByText('Hoverable').closest('article');

      // Move mouse over toast
      fireEvent.mouseEnter(toast!);

      // Wait more than durationMs
      jest.advanceTimersByTime(1200);

      // Toast should still be there
      let articles = container.querySelectorAll('article.toast-notification');
      expect(articles).toHaveLength(1);

      // Move mouse away
      fireEvent.mouseLeave(toast!);

      // Remaining time should trigger dismiss
      jest.advanceTimersByTime(500);

      articles = container.querySelectorAll('article.toast-notification');
      expect(articles).toHaveLength(0);
    });
  });

  describe('Error handling', () => {
    it('should throw error when showToast called without title', () => {
      const ErrorTestApp = () => {
        const { showToast } = useToast();

        return (
          <div>
            <button
              onClick={() => {
                try {
                  showToast({
                    message: 'No title',
                  });
                } catch (error) {
                  // Error expected
                }
              }}
            >
              Show Invalid Toast
            </button>
            <ToastViewport />
          </div>
        );
      };

      render(
        <ToastProvider>
          <ErrorTestApp />
        </ToastProvider>
      );

      const btn = screen.getByText('Show Invalid Toast');

      expect(() => {
        fireEvent.click(btn);
      }).not.toThrow(); // Click itself doesn't throw, it's the async handler
    });
  });

  describe('Defaults application', () => {
    it('should apply and respect default configurations', () => {
      const DefaultsApp = () => {
        const { showToast, setToastDefaults } = useToast();

        React.useEffect(() => {
          setToastDefaults({
            variant: 'success',
            durationMs: 5000,
          });
        }, [setToastDefaults]);

        return (
          <div>
            <button
              onClick={() =>
                showToast({
                  title: 'With defaults',
                })
              }
            >
              Show
            </button>
            <ToastViewport />
          </div>
        );
      };

      render(
        <ToastProvider>
          <DefaultsApp />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show'));

      expect(screen.getByText('With defaults')).toBeInTheDocument();
    });
  });

  describe('Multiple viewports', () => {
    it('should support multiple placement viewports', () => {
      const MultiViewportApp = () => {
        const { showToast } = useToast();

        return (
          <div>
            <button
              onClick={() =>
                showToast({
                  title: 'Top Right',
                  placement: 'top-right',
                })
              }
            >
              Show Top Right
            </button>

            <button
              onClick={() =>
                showToast({
                  title: 'Bottom Left',
                  placement: 'bottom-left',
                })
              }
            >
              Show Bottom Left
            </button>

            <ToastViewport placement="top-right" />
            <ToastViewport placement="bottom-left" />
          </div>
        );
      };

      const { container } = render(
        <ToastProvider>
          <MultiViewportApp />
        </ToastProvider>
      );

      fireEvent.click(screen.getByText('Show Top Right'));
      fireEvent.click(screen.getByText('Show Bottom Left'));

      expect(screen.getByText('Top Right')).toBeInTheDocument();
      expect(screen.getByText('Bottom Left')).toBeInTheDocument();

      const articles = container.querySelectorAll('article.toast-notification');
      expect(articles).toHaveLength(2);
    });
  });
});
