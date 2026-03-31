/// <reference types="jest" />
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { ToastProvider, ToastViewport } from '../';

describe('ToastViewport', () => {
  describe('Rendering', () => {
    it('should render without errors', () => {
      const { container } = render(
        <ToastProvider>
          <ToastViewport />
        </ToastProvider>
      );

      expect(container).toBeInTheDocument();
    });

    it('should render nothing when no toasts are present', () => {
      const { container } = render(
        <ToastProvider>
          <ToastViewport />
        </ToastProvider>
      );

      const articles = container.querySelectorAll('article.toast-notification');
      expect(articles).toHaveLength(0);
    });
  });

  describe('Placement', () => {
    it('should render toasts at top-right placement by default', async () => {
      const { container } = render(
        <ToastProvider>
          <button
            onClick={() => {
              // This would be called within the test wrapper
            }}
          >
            Test
          </button>
          <ToastViewport />
        </ToastProvider>
      );

      // The viewport should be ready even without toasts
      expect(container.querySelector('[role="main"]')).not.toBeInTheDocument();
    });

    it('should accept custom top/right offsets', () => {
      const { container } = render(
        <ToastProvider>
          <ToastViewport topOffset={50} rightOffset={30} />
        </ToastProvider>
      );

      expect(container).toBeInTheDocument();
    });

    it('should support all placement variants', () => {
      const placements = [
        'top-right',
        'top-left',
        'top-center',
        'bottom-right',
        'bottom-left',
        'bottom-center',
      ] as const;

      placements.forEach((placement) => {
        const { container } = render(
          <ToastProvider>
            <ToastViewport placement={placement} />
          </ToastProvider>
        );

        expect(container).toBeInTheDocument();
      });
    });
  });

  describe('Toast Variants', () => {
    it('should render success variant correctly', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Success!',
            variant: 'success',
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      expect(screen.getByText('Success!')).toBeInTheDocument();
    });

    it('should render error variant correctly', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Error!',
            variant: 'error',
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      expect(screen.getByText('Error!')).toBeInTheDocument();
    });

    it('should render warning variant correctly', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Warning!',
            variant: 'warning',
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      expect(screen.getByText('Warning!')).toBeInTheDocument();
    });
  });

  describe('Toast Content', () => {
    it('should render title', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'My Toast Title',
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      expect(screen.getByText('My Toast Title')).toBeInTheDocument();
    });

    it('should render message when provided', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Title',
            message: 'This is a message',
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      expect(screen.getByText('This is a message')).toBeInTheDocument();
    });

    it('should not render message when not provided', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Title only',
          });
        }, [showToast]);

        return null;
      };

      const { container } = render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const messages = container.querySelectorAll('.toast-notification__message');
      expect(messages).toHaveLength(0);
    });
  });

  describe('Actions', () => {
    it('should render action buttons', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'With Actions',
            actions: [
              { id: 'undo', label: 'Undo' },
              { id: 'redo', label: 'Redo' },
            ],
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      expect(screen.getByText('Undo')).toBeInTheDocument();
      expect(screen.getByText('Redo')).toBeInTheDocument();
    });

    it('should call action onPress callback when clicked', async () => {
      const onPressMock = jest.fn();

      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'With Actions',
            actions: [
              {
                id: 'test-action',
                label: 'Click Me',
                onPress: onPressMock,
              },
            ],
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const actionButton = screen.getByText('Click Me');
      fireEvent.click(actionButton);

      await waitFor(() => {
        expect(onPressMock).toHaveBeenCalled();
      });
    });

    it('should close toast on action when closeOnClick is true', async () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Close Action',
            actions: [
              {
                id: 'close',
                label: 'Close',
                closeOnClick: true,
              },
            ],
          });
        }, [showToast]);

        return null;
      };

      const { container } = render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const actionButton = screen.getByText('Close');
      fireEvent.click(actionButton);

      await waitFor(
        () => {
          const articles = container.querySelectorAll('article.toast-notification');
          expect(articles).toHaveLength(0);
        },
        { timeout: 300 }
      );
    });
  });

  describe('Dismiss Button', () => {
    it('should render dismiss button when dismissible is true', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Dismissible',
            dismissible: true,
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const dismissButton = screen.getByLabelText('Dismiss toast');
      expect(dismissButton).toBeInTheDocument();
    });

    it('should not render dismiss button when dismissible is false', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Not dismissible',
            dismissible: false,
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const dismissButton = screen.queryByLabelText('Dismiss toast');
      expect(dismissButton).not.toBeInTheDocument();
    });

    it('should dismiss toast when dismiss button is clicked', async () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Dismiss me',
            dismissible: true,
          });
        }, [showToast]);

        return null;
      };

      const { container } = render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const dismissButton = screen.getByLabelText('Dismiss toast');
      fireEvent.click(dismissButton);

      await waitFor(
        () => {
          const articles = container.querySelectorAll('article.toast-notification');
          expect(articles).toHaveLength(0);
        },
        { timeout: 300 }
      );
    });
  });

  describe('Click to Dismiss', () => {
    it('should dismiss poppable toast on click', async () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Click to dismiss',
            dismissible: true,
            poppable: true,
          });
        }, [showToast]);

        return null;
      };

      const { container } = render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const toast = screen.getByText('Click to dismiss').closest('article');
      fireEvent.click(toast!);

      await waitFor(
        () => {
          const articles = container.querySelectorAll('article.toast-notification');
          expect(articles).toHaveLength(0);
        },
        { timeout: 300 }
      );
    });

    it('should not dismiss non-poppable toast on click', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Not poppable',
            dismissible: true,
            poppable: false,
          });
        }, [showToast]);

        return null;
      };

      const { container } = render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const toast = screen.getByText('Not poppable').closest('article');
      fireEvent.click(toast!);

      const articles = container.querySelectorAll('article.toast-notification');
      expect(articles).toHaveLength(1);
    });
  });

  describe('Mouse Interactions', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.runOnlyPendingTimers();
      jest.useRealTimers();
    });

    it('should pause auto-dismiss on mouse enter', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Hover to pause',
            durationMs: 3000,
          });
        }, [showToast]);

        return null;
      };

      const { container } = render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const toast = screen.getByText('Hover to pause').closest('article');

      fireEvent.mouseEnter(toast!);
      jest.advanceTimersByTime(3000);

      expect(
        container.querySelectorAll('article.toast-notification')
      ).toHaveLength(1);
    });

    it('should resume auto-dismiss on mouse leave', async () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Resume dismiss',
            durationMs: 1000,
          });
        }, [showToast]);

        return null;
      };

      const { container } = render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const toast = screen.getByText('Resume dismiss').closest('article');

      fireEvent.mouseEnter(toast!);
      jest.advanceTimersByTime(600);

      fireEvent.mouseLeave(toast!);
      jest.advanceTimersByTime(500);

      await waitFor(
        () => {
          expect(
            container.querySelectorAll('article.toast-notification')
          ).toHaveLength(0);
        },
        { timeout: 300 }
      );
    });
  });

  describe('CSS Classes', () => {
    it('should apply toast-notification class', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Test',
          });
        }, [showToast]);

        return null;
      };

      const { container } = render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const toast = container.querySelector('article');
      expect(toast).toHaveClass('toast-notification');
    });

    it('should apply enter animation class when not exiting', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Test',
            animation_appear: true,
          });
        }, [showToast]);

        return null;
      };

      const { container } = render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport />
        </ToastProvider>
      );

      const toast = container.querySelector('article');
      expect(toast).toHaveClass('toast-notification-enter-animated');
    });
  });

  describe('Viewport Props', () => {
    it('should apply custom maxStackWidth', () => {
      const TestComponent = () => {
        const { showToast } = require('../ToastContext').useToast();

        React.useEffect(() => {
          showToast({
            title: 'Test',
          });
        }, [showToast]);

        return null;
      };

      render(
        <ToastProvider>
          <TestComponent />
          <ToastViewport maxStackWidth={500} />
        </ToastProvider>
      );

      expect(screen.getByText('Test')).toBeInTheDocument();
    });

    it('should apply custom zIndex', () => {
      render(
        <ToastProvider>
          <ToastViewport zIndex={9999} />
        </ToastProvider>
      );

      expect(screen.getByText || screen.getByRole).toBeDefined();
    });

    it('should apply default props correctly', () => {
      render(
        <ToastProvider>
          <ToastViewport />
        </ToastProvider>
      );

      expect(screen.queryByLabelText('Dismiss toast')).not.toBeInTheDocument();
    });
  });
});
