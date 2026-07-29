import { render, screen } from '@testing-library/react';
import App from './App';

describe('App', () => {
  test('renders a h1 element with the text School Dashboard', () => {
    render(<App />);
    const heading = screen.getByRole('heading', { name: /school dashboard/i });
    expect(heading).toBeInTheDocument();
  });

  test('renders the correct text in the app-body and app-footer paragraphs', () => {
    render(<App />);
    const bodyParagraph = screen.getByText(/login to access the full dashboard/i);
    const currentYear = new Date().getFullYear();
    const footerParagraph = screen.getByText(
      new RegExp(`copyright ${currentYear} - holberton school`, 'i')
    );
    expect(bodyParagraph).toBeInTheDocument();
    expect(footerParagraph).toBeInTheDocument();
  });

  test('renders an img element', () => {
    render(<App />);
    const image = screen.getByAltText(/holberton logo/i);
    expect(image).toBeInTheDocument();
  });

  test('renders 2 input elements for email and password', () => {
    render(<App />);
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
  });

  test('renders 2 label elements with the text Email and Password', () => {
    const { container } = render(<App />);
    const labels = Array.from(container.querySelectorAll('label'));
    expect(labels).toHaveLength(2);
    expect(labels.some((label) => /email/i.test(label.textContent))).toBe(true);
    expect(labels.some((label) => /password/i.test(label.textContent))).toBe(true);
  });

  test('renders a button with the text OK', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /ok/i });
    expect(button).toBeInTheDocument();
  });
});
