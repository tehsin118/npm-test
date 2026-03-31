/// <reference types="jest" />
import React from 'react';
import { renderHook, act, waitFor } from '@testing-library/react';
import type { ShowToastInput } from '../ToastContext';
import { ToastProvider, useToast } from '../ToastContext';

describe('ToastContext', () => {
  describe('ToastProvider', () => {
    it('should render children without errors', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      expect(result.current).toBeDefined();
      expect(result.current.toasts).toEqual([]);
    });

    it('should throw error when useToast is used outside provider', () => {
      expect(() => renderHook(() => useToast())).toThrow(
        'useToast must be used within <ToastProvider>.'
      );
    });
  });

  describe('showToast', () => {
    it('should create a toast with minimum required props', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      let toastId: string;
      act(() => {
        toastId = result.current.showToast({
          title: 'Test Toast',
        });
      });

      expect(result.current.toasts).toHaveLength(1);
      expect(result.current.toasts[0].title).toBe('Test Toast');
      expect(result.current.toasts[0].id).toBe(toastId!);
      expect(result.current.toasts[0].variant).toBe('info');
      expect(result.current.toasts[0].dismissible).toBe(true);
    });

    it('should create a toast with all custom props', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      const customProps: ShowToastInput = {
        title: 'Success!',
        message: 'Your changes were saved',
        variant: 'success',
        durationMs: 5000,
        placement: 'top-right',
        dismissible: true,
        poppable: false,
        width: 400,
      };

      act(() => {
        result.current.showToast(customProps);
      });

      const toast = result.current.toasts[0];
      expect(toast.title).toBe('Success!');
      expect(toast.message).toBe('Your changes were saved');
      expect(toast.variant).toBe('success');
      expect(toast.durationMs).toBe(5000);
      expect(toast.placement).toBe('top-right');
      expect(toast.dismissible).toBe(true);
      expect(toast.poppable).toBe(false);
      expect(toast.width).toBe(400);
    });

    it('should throw error if title is not provided', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      expect(() => {
        act(() => {
          result.current.showToast({});
        });
      }).toThrow('showToast requires a title');
    });

    it('should return a unique ID for each toast', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      let id1 = '';
      let id2 = '';

      act(() => {
        id1 = result.current.showToast({ title: 'Toast 1' });
        id2 = result.current.showToast({ title: 'Toast 2' });
      });

      expect(id1).not.toBe(id2);
      expect(result.current.toasts).toHaveLength(2);
    });

    it('should apply toast defaults', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      act(() => {
        result.current.setToastDefaults({
          variant: 'success',
          placement: 'bottom-right',
          durationMs: 4000,
        });
      });

      act(() => {
        result.current.showToast({ title: 'With defaults' });
      });

      const toast = result.current.toasts[0];
      expect(toast.variant).toBe('success');
      expect(toast.placement).toBe('bottom-right');
      expect(toast.durationMs).toBe(4000);
    });

    it('should override defaults with provided props', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      act(() => {
        result.current.setToastDefaults({
          variant: 'success',
          placement: 'bottom-right',
        });
      });

      act(() => {
        result.current.showToast({
          title: 'Override',
          variant: 'error',
        });
      });

      const toast = result.current.toasts[0];
      expect(toast.variant).toBe('error');
      expect(toast.placement).toBe('bottom-right');
    });
  });

  describe('dismissToast', () => {
    it('should mark toast as exiting', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      let toastId = '';
      act(() => {
        toastId = result.current.showToast({ title: 'Test' });
      });

      expect(result.current.toasts[0].isExiting).toBe(false);

      act(() => {
        result.current.dismissToast(toastId!);
      });

      expect(result.current.toasts[0].isExiting).toBe(true);
    });

    it('should remove toast after exit animation completes', async () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      let toastId = '';
      act(() => {
        toastId = result.current.showToast({ title: 'Test' });
      });

      expect(result.current.toasts).toHaveLength(1);

      act(() => {
        result.current.dismissToast(toastId!, 'manual');
      });

      expect(result.current.toasts[0].isExiting).toBe(true);

      await waitFor(
        () => {
          expect(result.current.toasts).toHaveLength(0);
        },
        { timeout: 300 }
      );
    });

    it('should support different dismiss reasons', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      const reasons: Array<'manual' | 'timeout' | 'action' | 'pop'> = [
        'manual',
        'timeout',
        'action',
        'pop',
      ];

      reasons.forEach((reason) => {
        let toastId = '';
        act(() => {
          toastId = result.current.showToast({ title: `Test ${reason}` });
        });

        expect(() => {
          act(() => {
            result.current.dismissToast(toastId!, reason);
          });
        }).not.toThrow();
      });
    });

    it('should use pop animation when reason is pop', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      let toastId = '';
      act(() => {
        toastId = result.current.showToast({
          title: 'Test',
          exitAnimation: 'fade',
        });
      });

      act(() => {
        result.current.dismissToast(toastId!, 'pop');
      });

      expect(result.current.toasts[0].exitAnimation).toBe('pop');
    });
  });

  describe('pauseToastAutoDismiss', () => {
    it('should pause auto-dismiss timer', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      let toastId = '';
      act(() => {
        toastId = result.current.showToast({
          title: 'Test',
          durationMs: 5000,
        });
      });

      act(() => {
        result.current.pauseToastAutoDismiss(toastId!);
      });

      expect(result.current.toasts).toHaveLength(1);
    });
  });

  describe('resumeToastAutoDismiss', () => {
    it('should resume auto-dismiss timer', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      let toastId = '';
      act(() => {
        toastId = result.current.showToast({
          title: 'Test',
          durationMs: 5000,
        });
      });

      act(() => {
        result.current.pauseToastAutoDismiss(toastId!);
        result.current.resumeToastAutoDismiss(toastId!);
      });

      expect(result.current.toasts).toHaveLength(1);
    });
  });

  describe('clearToasts', () => {
    it('should remove all toasts', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      act(() => {
        result.current.showToast({ title: 'Toast 1' });
        result.current.showToast({ title: 'Toast 2' });
        result.current.showToast({ title: 'Toast 3' });
      });

      expect(result.current.toasts).toHaveLength(3);

      act(() => {
        result.current.clearToasts();
      });

      expect(result.current.toasts).toHaveLength(0);
    });
  });

  describe('setToastDefaults', () => {
    it('should set default toast properties', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      act(() => {
        result.current.setToastDefaults({
          variant: 'warning',
          durationMs: 3000,
        });
      });

      act(() => {
        result.current.showToast({ title: 'Test' });
      });

      expect(result.current.toasts[0].variant).toBe('warning');
      expect(result.current.toasts[0].durationMs).toBe(3000);
    });

    it('should clear defaults when null is passed', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      act(() => {
        result.current.setToastDefaults({
          variant: 'success',
        });
        result.current.setToastDefaults(null);
      });

      act(() => {
        result.current.showToast({ title: 'Test' });
      });

      expect(result.current.toasts[0].variant).toBe('info');
    });
  });

  describe('Toast auto-dismiss', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.runOnlyPendingTimers();
      jest.useRealTimers();
    });

    it('should auto-dismiss toast after durationMs', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      act(() => {
        result.current.showToast({
          title: 'Test',
          durationMs: 3000,
        });
      });

      expect(result.current.toasts).toHaveLength(1);

      act(() => {
        jest.advanceTimersByTime(3000);
      });

      expect(result.current.toasts[0].isExiting).toBe(true);

      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(result.current.toasts).toHaveLength(0);
    });

    it('should not auto-dismiss if durationMs is 0 or negative', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      act(() => {
        result.current.showToast({
          title: 'Test',
          durationMs: 0,
        });
      });

      act(() => {
        jest.advanceTimersByTime(10000);
      });

      expect(result.current.toasts).toHaveLength(1);
      expect(result.current.toasts[0].isExiting).toBe(false);
    });
  });

  describe('Toast ordering', () => {
    it('should maintain insertion order with incrementing order values', () => {
      const { result } = renderHook(() => useToast(), {
        wrapper: ({ children }: { children: React.ReactNode }) => <ToastProvider>{children}</ToastProvider>,
      });

      act(() => {
        result.current.showToast({ title: 'Toast 1' });
        result.current.showToast({ title: 'Toast 2' });
        result.current.showToast({ title: 'Toast 3' });
      });

      const orders = result.current.toasts.map((t) => t.order);
      expect(orders).toEqual([1, 2, 3]);
    });
  });
});
