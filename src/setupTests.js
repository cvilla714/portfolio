// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';

// This version of Testing Library needs clearImmediate, which newer Jest environments leave out
global.setImmediate = global.setImmediate || ((callback, ...args) => setTimeout(callback, 0, ...args));
global.clearImmediate = global.clearImmediate || clearTimeout;
