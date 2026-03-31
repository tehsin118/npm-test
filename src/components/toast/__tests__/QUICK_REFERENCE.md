# Toast Test Quick Reference

Fast lookup for common test commands and configurations.

## Install & Run (30 seconds)

```bash
# 1. Install dependencies (one-time)
npm install --save-dev jest ts-jest @types/jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom identity-obj-proxy

# 2. Run tests
npm test

# 3. View coverage
npm test -- --coverage
```

## Common Commands

| Command | Purpose |
|---------|---------|
| `npm test` | Run all tests |
| `npm test -- --watch` | Watch mode (re-run on changes) |
| `npm test -- --coverage` | Generate coverage report |
| `npm test ToastContext` | Run specific file |
| `npm test -- -t "showToast"` | Run tests matching pattern |
| `npm test -- --debug` | Debug mode |
| `npm test -- --bail` | Stop on first failure |

## Configuration Checklist

- [ ] Jest installed: `npm install --save-dev jest`
- [ ] TypeScript support: `npm install --save-dev ts-jest @types/jest`
- [ ] React Testing Library: `npm install --save-dev @testing-library/react @testing-library/jest-dom`
- [ ] DOM environment: `npm install --save-dev jest-environment-jsdom`
- [ ] CSS mocking: `npm install --save-dev identity-obj-proxy`
- [ ] `jest.config.js` copied to project root
- [ ] `src/setupTests.ts` created
- [ ] Test files exist in `src/components/toast/__tests__/`

## File Locations

```
Project Root/
├── jest.config.js                    ← Copy to root
├── src/
│   ├── setupTests.ts                 ← Create here
│   └── components/toast/__tests__/
│       ├── ToastContext.test.tsx      ← 35+ tests
│       ├── ToastViewport.test.tsx     ← 45+ tests
│       └── Toast.integration.test.tsx ← 20+ tests
```

## Test Files Overview

### ToastContext.test.tsx
Tests for state management and hook:
- Toast creation
- Toast dismissal
- Auto-dismiss
- Defaults
- Timer management

### ToastViewport.test.tsx
Tests for rendering:
- Placements
- Variants
- Content display
- Actions
- Animations

### Toast.integration.test.tsx
End-to-end tests:
- Full workflows
- Multiple toasts
- Hover interactions
- Multiple viewports

## Writing a Simple Test

```typescript
import { renderHook, act } from '@testing-library/react';
import { ToastProvider, useToast } from '../';

it('should show a toast', () => {
  const { result } = renderHook(() => useToast(), {
    wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
  });

  act(() => {
    result.current.showToast({ title: 'Test' });
  });

  expect(result.current.toasts).toHaveLength(1);
  expect(result.current.toasts[0].title).toBe('Test');
});
```

## Testing Patterns at a Glance

### Hook testing
```typescript
renderHook(() => useToast(), {
  wrapper: ({ children }) => <ToastProvider>{children}</ToastProvider>,
});
```

### Component rendering
```typescript
const { container } = render(
  <ToastProvider>
    <YourComponent />
    <ToastViewport />
  </ToastProvider>
);
```

### User clicks
```typescript
fireEvent.click(screen.getByText('Button'));
```

### Timer testing
```typescript
jest.useFakeTimers();
act(() => jest.advanceTimersByTime(3000));
jest.useRealTimers();
```

### Async waits
```typescript
await waitFor(() => {
  expect(something).toBe(true);
});
```

## Expected Results

### Coverage
```
Statements:   95%+
Branches:     90%+
Functions:    95%+
Lines:        95%+
```

### Test Count
- 35+ ToastContext tests
- 45+ ToastViewport tests
- 20+ Integration tests
- 100+ total test cases

### Execution Time
- ~5-10 seconds (depends on machine)
- With coverage: ~10-15 seconds

## Troubleshooting 2-Minute

| Problem | Solution |
|---------|----------|
| "Cannot find module" | `npm install` the missing package |
| Tests hang | Add `jest.useRealTimers()` in afterEach |
| "act() warning" | Wrap state changes in `act()` |
| No TypeScript support | Install `ts-jest` and `@types/jest` |
| CSS errors | Install `identity-obj-proxy` |
| Provider error | Use wrapper in renderHook |

## npm Package: Before Publishing

```bash
# Run all checks
npm test                    # ✓ All tests pass
npm test -- --coverage      # ✓ Coverage > 90%
npm run build              # ✓ Builds successfully
npm pack                   # ✓ Creates package preview

# Then publish
npm publish
```

## Adding to package.json

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage",
    "test:debug": "node --inspect-brk node_modules/.bin/jest --runInBand"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.1.0",
    "@testing-library/react": "^14.1.0",
    "@types/jest": "^29.5.0",
    "identity-obj-proxy": "^3.0.0",
    "jest": "^29.7.0",
    "jest-environment-jsdom": "^29.7.0",
    "ts-jest": "^29.1.0"
  }
}
```

## Useful VS Code Extensions

- Jest (orta.code-jest)
- Jest Runner (firsttris.vscode-jest-runner)
- Test Explorer

## Debug Tips

```typescript
// Print DOM
screen.debug();
console.log(container.innerHTML);

// Check what queries find
screen.logTestingPlaygroundURL();

// Get computed styles
console.log(window.getComputedStyle(element));
```

## No Time? Minimum Setup

```bash
# Install minimal
npm i -D jest ts-jest @types/jest @testing-library/react @testing-library/jest-dom jest-environment-jsdom identity-obj-proxy

# Run tests
npm test
```

That's it! Tests will execute with the provided `jest.config.js`.

## Next: Extend Tests

Once base tests are working:

1. Review `PATTERNS.md` for examples
2. Add tests for your new features
3. Keep coverage above thresholds
4. Update `TEST_SUMMARY.md` if adding major features

## Documentation Map

- **Quick Start:** This file ← You are here
- **Full Guide:** `README.md`
- **Patterns:** `PATTERNS.md`
- **Setup:** `DEPENDENCIES.md`
- **Summary:** `TEST_SUMMARY.md`

---

💡 **Pro Tip:** Run `npm test -- --watch` during development. Tests re-run automatically when you save files.
