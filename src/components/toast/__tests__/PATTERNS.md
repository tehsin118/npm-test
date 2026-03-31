# Toast Testing Best Practices & Patterns

This guide provides common patterns and best practices for testing the Toast component.

## Table of Contents

1. [Hook Testing Patterns](#hook-testing-patterns)
2. [Component Rendering Patterns](#component-rendering-patterns)
3. [Async and Timer Patterns](#async-and-timer-patterns)
4. [User Interaction Patterns](#user-interaction-patterns)
5. [Debugging Patterns](#debugging-patterns)

## Hook Testing Patterns

### Testing useToast Hook

```typescript
import { renderHook, act } from '@testing-library/react';
import { ToastProvider, useToast } from '../';

describe('useToast Hook', () => {
  it('should provide toast methods', () => {
    const { result } = renderHook(() => useToast(), {
      wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
    });

    expect(result.current.showToast).toBeDefined();
    expect(result.current.dismissToast).toBeDefined();
    expect(result.current.clearToasts).toBeDefined();
  });

  it('should update state when action is called', () => {
    const { result } = renderHook(() => useToast(), {
      wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
    });

    // Initial state
    expect(result.current.toasts).toHaveLength(0);

    // Perform action with act()
    act(() => {
      result.current.showToast({ title: 'Test' });
    });

    // Verify state update
    expect(result.current.toasts).toHaveLength(1);
  });
});
```

**Key Points:**
- Always wrap state changes in `act()`
- Use the wrapper prop to provide context
- Check both initial state and post-action state

### Testing Multiple Hook Instances

```typescript
it('should isolate state between hook instances', () => {
  const { result: hook1 } = renderHook(() => useToast(), {
    wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
  });

  const { result: hook2 } = renderHook(() => useToast(), {
    wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
  });

  act(() => {
    hook1.current.showToast({ title: 'Toast 1' });
  });

  // Each hook has its own provider, so state is isolated
  expect(hook1.current.toasts).toHaveLength(1);
  expect(hook2.current.toasts).toHaveLength(0);
});
```

## Component Rendering Patterns

### Testing Component Integration

```typescript
import { render, screen } from '@testing-library/react';

describe('Toast Rendering', () => {
  const TestApp = ({ toastConfig }: { toastConfig?: any }) => {
    const { showToast } = useToast();

    React.useEffect(() => {
      if (toastConfig) {
        showToast(toastConfig);
      }
    }, [showToast, toastConfig]);

    return <ToastViewport />;
  };

  it('should render toast content', () => {
    render(
      <ToastProvider>
        <TestApp toastConfig={{ title: 'Test', message: 'Message' }} />
      </ToastProvider>
    );

    expect(screen.getByText('Test')).toBeInTheDocument();
    expect(screen.getByText('Message')).toBeInTheDocument();
  });
});
```

### Testing with Container Queries

```typescript
it('should apply correct CSS class', () => {
  const { container } = render(
    <ToastProvider>
      <TestApp toastConfig={{ title: 'Test', variant: 'success' }} />
    </ToastProvider>
  );

  const toast = container.querySelector('article.toast-notification');
  expect(toast).toBeInTheDocument();
  expect(toast).toHaveClass('toast-notification-enter-animated');
});
```

## Async and Timer Patterns

### Testing Auto-Dismiss with Fake Timers

```typescript
describe('Auto-dismiss behavior', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('should dismiss toast after durationMs', async () => {
    const { container } = render(
      <ToastProvider>
        <TestApp toastConfig={{ title: 'Test', durationMs: 2000 }} />
      </ToastProvider>
    );

    // Toast exists initially
    expect(container.querySelector('article')).toBeInTheDocument();

    // Advance timers
    act(() => {
      jest.advanceTimersByTime(2000);
    });

    // Toast is marked as exiting
    expect(container.querySelector('article')).toHaveClass(
      'toast-notification-leave'
    );

    // Advance past animation
    act(() => {
      jest.advanceTimersByTime(200);
    });

    // Toast is removed
    expect(container.querySelector('article')).not.toBeInTheDocument();
  });
});
```

**Key Points:**
- Call `jest.useFakeTimers()` before the test
- Call `jest.useRealTimers()` after to prevent timer leaks
- Use `act()` when advancing timers
- Check state at each phase (initial, exiting, removed)

### Testing with waitFor

```typescript
it('should eventually dismiss toast', async () => {
  const { container } = render(
    <ToastProvider>
      <TestApp toastConfig={{ title: 'Test', durationMs: 100 }} />
    </ToastProvider>
  );

  await waitFor(
    () => {
      const articles = container.querySelectorAll('article');
      expect(articles).toHaveLength(0);
    },
    { timeout: 500 } // Total wait time
  );
});
```

## User Interaction Patterns

### Testing Click Interactions

```typescript
import { fireEvent } from '@testing-library/react';

describe('Click interactions', () => {
  it('should dismiss on button click', () => {
    const { container } = render(
      <ToastProvider>
        <TestApp toastConfig={{ title: 'Test', dismissible: true }} />
      </ToastProvider>
    );

    const dismissBtn = screen.getByLabelText('Dismiss toast');
    fireEvent.click(dismissBtn);

    const toast = container.querySelector('article');
    expect(toast).toHaveClass('toast-notification-leave');
  });

  it('should call action callback on button click', () => {
    const onPressMock = jest.fn();

    const { result } = renderHook(() => useToast(), {
      wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
    });

    act(() => {
      result.current.showToast({
        title: 'Test',
        actions: [{ id: 'action', label: 'Click', onPress: onPressMock }],
      });
    });

    const btn = screen.getByText('Click');
    fireEvent.click(btn);

    expect(onPressMock).toHaveBeenCalled();
  });
});
```

### Testing Mouse Interactions

```typescript
describe('Mouse interactions', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should pause dismiss on mouse enter', () => {
    const { container } = render(
      <ToastProvider>
        <TestApp toastConfig={{ title: 'Test', durationMs: 3000 }} />
      </ToastProvider>
    );

    const toast = container.querySelector('article')!;

    // Hover over toast
    fireEvent.mouseEnter(toast);

    // Advance timer past auto-dismiss
    act(() => {
      jest.advanceTimersByTime(3000);
    });

    // Toast should still be there
    expect(container.querySelector('article')).toBeInTheDocument();
  });

  it('should resume dismiss on mouse leave', () => {
    const { container } = render(
      <ToastProvider>
        <TestApp toastConfig={{ title: 'Test', durationMs: 2000 }} />
      </ToastProvider>
    );

    const toast = container.querySelector('article')!;

    fireEvent.mouseEnter(toast);
    act(() => {
      jest.advanceTimersByTime(1500);
    });

    fireEvent.mouseLeave(toast);
    act(() => {
      jest.advanceTimersByTime(600);
    });

    expect(container.querySelector('article')).toHaveClass(
      'toast-notification-leave'
    );
  });
});
```

### Testing with user-event (Recommended)

```typescript
import { userEvent } from '@testing-library/user-event';

it('should handle user typing in action', async () => {
  const user = userEvent.setup();

  render(
    <ToastProvider>
      <TestApp toastConfig={{ title: 'Test' }} />
    </ToastProvider>
  );

  const button = screen.getByRole('button', { name: /action/i });
  await user.click(button);

  // Verify result
  expect(button).toBeFocused();
});
```

## Debugging Patterns

### Printing DOM State

```typescript
import { screen, debug } from '@testing-library/react';

it('debug example', () => {
  const { container } = render(
    <ToastProvider>
      <TestApp />
    </ToastProvider>
  );

  // Print full DOM
  debug();

  // Print specific element
  debug(container.querySelector('article'));

  // Print via screen
  screen.debug();
});
```

### Checking Element Queries

```typescript
it('debug queries', () => {
  render(
    <ToastProvider>
      <TestApp toastConfig={{ title: 'Test' }} />
    </ToastProvider>
  );

  // Find element
  const element = screen.getByText('Test');

  // Check computed styles
  console.log(window.getComputedStyle(element));

  // Check attributes
  console.log(element.getAttribute('class'));
});
```

### Using Testing Playground

```typescript
it('debug with playground', () => {
  render(
    <ToastProvider>
      <TestApp />
    </ToastProvider>
  );

  // Opens an interactive console for finding elements
  screen.logTestingPlaygroundURL();
});
```

## Advanced Patterns

### Testing Error States

```typescript
it('should throw on missing required prop', () => {
  expect(() => {
    renderHook(() => useToast(), {
      wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
    }).result.current.showToast({});
  }).toThrow('showToast requires a title');
});
```

### Testing Concurrent Toasts

```typescript
it('should handle many concurrent toasts', () => {
  const { result } = renderHook(() => useToast(), {
    wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
  });

  act(() => {
    for (let i = 0; i < 100; i++) {
      result.current.showToast({ title: `Toast ${i}` });
    }
  });

  expect(result.current.toasts).toHaveLength(100);
});
```

### Testing Memory Management

```typescript
it('should clean up timers on unmount', () => {
  const { unmount } = render(
    <ToastProvider>
      <TestApp toastConfig={{ title: 'Test', durationMs: 10000 }} />
    </ToastProvider>
  );

  unmount();

  // Verify no pending timers
  expect(jest.getTimerCount()).toBe(0);
});
```

## Test Coverage Checklist

- [ ] **Happy Path**: Normal user flow works
- [ ] **Edge Cases**: Boundary conditions (0, max, empty)
- [ ] **Error States**: Invalid inputs handled gracefully
- [ ] **Async**: Timers and async operations behave correctly
- [ ] **User Interactions**: All user actions work
- [ ] **Integration**: Components work together
- [ ] **Performance**: No memory leaks or timer leaks
- [ ] **Accessibility**: ARIA labels and semantic HTML

## Common Pitfalls

1. **Forgetting act()** - Wrap state changes in `act()`
2. **Not cleaning up timers** - Call `useRealTimers()` after each test
3. **Testing implementation details** - Test behavior, not internals
4. **Not waiting for async** - Use `waitFor()` for async operations
5. **Incorrect selector** - Use `screen` queries for better error messages

## Resources

- [React Testing Library Docs](https://testing-library.com/react)
- [Jest Documentation](https://jestjs.io/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
