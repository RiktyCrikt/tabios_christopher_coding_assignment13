import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Text from './Text';

describe('Text component', () => {
  it('renders visibly', () => {
    render(<Text>Sample text</Text>);

    expect(screen.getByText('Sample text')).toBeVisible();
  });

  it('has a grey background when disabled', () => {
    render(<Text disabled>Sample text</Text>);

    const text = screen.getByText('Sample text');

    expect(text).toHaveAttribute('aria-disabled', 'true');
    expect(getComputedStyle(text).backgroundColor).toBe('rgb(229, 231, 235)');
  });

  it('uses a not-allowed cursor when disabled', () => {
    render(<Text disabled>Sample text</Text>);

    expect(screen.getByText('Sample text')).toHaveStyle({
      cursor: 'not-allowed',
    });
  });

  it('prevents nested links from receiving focus when disabled', () => {
    render(
      <Text disabled>
        <a href="#example">Learn More</a>
      </Text>
    );

    const link = screen.getByText('Learn More');

    expect(link.closest('[inert]')).not.toBeNull();

    link.focus();

    expect(link).not.toHaveFocus();
  });

  it.each([
    ['small', '12px'],
    ['medium', '14px'],
    ['large', '18px'],
    ['extra-large', '24px'],
  ] as const)('renders the %s font size correctly', (size, fontSize) => {
    render(<Text size={size}>Sample text</Text>);

    expect(screen.getByText('Sample text')).toHaveStyle({
      fontSize,
    });
  });

  it.each([
    ['normal', '400'],
    ['medium', '500'],
    ['semibold', '600'],
    ['bold', '700'],
  ] as const)('renders the %s font weight correctly', (weight, fontWeight) => {
    render(<Text weight={weight}>Sample text</Text>);

    expect(screen.getByText('Sample text')).toHaveStyle({
      fontWeight,
    });
  });

  it.each(['left', 'center', 'right', 'justify'] as const)(
    'renders %s alignment correctly',
    (align) => {
      render(<Text align={align}>Sample text</Text>);

      expect(screen.getByText('Sample text')).toHaveStyle({
        textAlign: align,
      });
    }
  );

  it('renders a custom text color', () => {
    render(<Text color="#2563eb">Sample text</Text>);

    expect(getComputedStyle(screen.getByText('Sample text')).color).toBe('rgb(37, 99, 235)');
  });

  it('renders a paragraph by default', () => {
    render(<Text>Sample text</Text>);

    expect(screen.getByText('Sample text').tagName).toBe('P');
  });

  it('renders a heading when specified', () => {
    render(<Text as="h1">Sample heading</Text>);

    expect(
      screen.getByRole('heading', {
        name: 'Sample heading',
        level: 1,
      })
    ).toBeVisible();
  });

  it('renders a span when specified', () => {
    render(<Text as="span">Inline text</Text>);

    expect(screen.getByText('Inline text').tagName).toBe('SPAN');
  });

  it('renders nested content', () => {
    render(
      <Text>
        This is <strong>bold text</strong>.
      </Text>
    );

    expect(screen.getByText('bold text')).toBeVisible();
  });
});
