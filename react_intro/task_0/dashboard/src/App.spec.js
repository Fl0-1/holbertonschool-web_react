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
});
