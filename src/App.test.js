import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the static product list title', () => {
  render(<App />);
  const heading = screen.getByText(/static product list/i);
  expect(heading).toBeInTheDocument();
});
