import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio site', () => {
  render(<App />);
  const roleElement = screen.getByText(/Master's Student & AI Engineer/i);
  expect(roleElement).toBeInTheDocument();
});
