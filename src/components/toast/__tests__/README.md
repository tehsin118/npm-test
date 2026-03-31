# Toast Component Tests

Comprehensive test suite for the Toast notification system.

## Test Files

### `ToastContext.test.tsx`
Tests for the toast context provider and state management:
- Provider initialization and error handling
- `showToast()` - Creating toasts with various configurations
- Toast defaults and overrides
- `dismissToast()` - Dismissing toasts with different reasons
- Auto-dismiss functionality
- Timer management (pause, resume)
- Toast clearing
- Toast ordering

**Key test cases:**
- ✓ Toast creation with required and optional props
- ✓ Toast ID uniqueness
- ✓ Default property application
- ✓ Manual, timeout, action, and pop dismiss reasons
- ✓ Exit animation handling
- ✓ Auto-dismiss after configured duration
- ✓ Timer pause/resume on mouse interactions

### `ToastViewport.test.tsx`
Tests for the React component rendering:
- Viewport rendering
- Placement variants (all 6 directions)
- Toast content rendering (title, message)
- Variant styling (success, error, warning, info, question)
- Action buttons and callbacks
- Dismiss button visibility and interaction
- Click-to-dismiss (poppable)
- Mouse interactions (hover pause/resume)
- CSS classes and animations

**Key test cases:**
- ✓ Correct placement positioning
- ✓ All variant rendering
- ✓ Title and message display
- ✓ Action button callbacks
- ✓ Auto-dismiss on action with closeOnClick
- ✓ Dismiss button rendering and functionality
- ✓ Mouse hover pauses countdown
- ✓ Animation classes applied correctly

### `Toast.integration.test.tsx`
End-to-end tests for the complete toast system:
- Full toast lifecycle from creation to removal
- Multiple toast management
- Variant handling
- Action handling
- Auto-dismiss with hover interactions
- Multiple viewport support
- Default configuration application

**Key test cases:**
- ✓ Complete lifecycle: show → auto-dismiss → removal
- ✓ Multiple toasts with different variants
- ✓ Action handling and closeOnClick behavior
- ✓ Toast pause on hover and resume on unhover
- ✓ Multiple placement viewports
- ✓ Default prop application

## Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npm test ToastContext.test.tsx
npm test ToastViewport.test.tsx
npm test Toast.integration.test.tsx
```

### Run tests in watch mode
```bash
npm test -- --watch
```

### Run with coverage
```bash
npm test -- --coverage
```

### Run specific test suite
```bash
npm test -- -t "ToastProvider"
npm test -- -t "should render title"
```

## Test Setup

Tests use:
- **Jest** - Test runner
- **React Testing Library** - React component testing utilities
- **Fake timers** - For testing auto-dismiss and delays

### Jest Configuration
The project should have Jest configured for TypeScript and React in `jest.config.js` or `package.json`:

```json
{
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "jsdom",
    "setupFilesAfterEnv": ["<rootDir>/src/setupTests.ts"],
    "moduleNameMapper": {
      "\\.(css|less|scss|sass)$": "identity-obj-proxy"
    }
  }
}
```

## Coverage

Expected coverage targets:
- **Statements:** > 95%
- **Branches:** > 90%
- **Functions:** > 95%
- **Lines:** > 95%

## Mocking and Testing Patterns

### Testing with fake timers
```typescript
beforeEach(() => {
  jest.useFakeTimers();
});

afterEach(() => {
  jest.runOnlyPendingTimers();
  jest.useRealTimers();
});

// Test auto-dismiss
jest.advanceTimersByTime(3000);
```

### Testing hooks with renderHook
```typescript
const { result } = renderHook(() => useToast(), {
  wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
});

act(() => {
  result.current.showToast({ title: 'Test' });
});
```

### Testing component rendering
```typescript
render(
  <ToastProvider>
    <TestComponent />
    <ToastViewport />
  </ToastProvider>
);

fireEvent.click(screen.getByText('Show Toast'));
```

## Common Test Patterns

### Test a simple toast creation
```typescript
it('should create a toast', () => {
  const { result } = renderHook(() => useToast(), {
    wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
  });

  act(() => {
    result.current.showToast({ title: 'Test' });
  });

  expect(result.current.toasts).toHaveLength(1);
});
```

### Test auto-dismiss with timer
```typescript
jest.useFakeTimers();

act(() => {
  result.current.showToast({ title: 'Test', durationMs: 3000 });
  jest.advanceTimersByTime(3000);
});

await waitFor(() => {
  expect(result.current.toasts).toHaveLength(0);
});
```

### Test user interactions
```typescript
fireEvent.click(screen.getByText('Dismiss'));

await waitFor(() => {
  expect(screen.queryByText('Test')).not.toBeInTheDocument();
});
```

## Debugging Tests

### Print DOM
```typescript
import { screen, debug } from '@testing-library/react';

// In test:
screen.debug(); // Full DOM
screen.debug(screen.getByText('Test')); // Specific element
```

### Check what's rendered
```typescript
expect(container.innerHTML).toContain('text');
```

### Get more details about queries
```typescript
screen.logTestingPlaygroundURL(); // Opens Testing Playground
```

## Contributing to Tests

When adding new features:
1. Add corresponding unit tests
2. Add integration tests if feature spans multiple components
3. Ensure coverage remains above 90%
4. Follow existing test patterns and naming conventions
5. Update this README with new test cases
