import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Card } from './Card';

describe('Card Component', () => {
  it('renders with children content', () => {
    render(<Card>Card Content</Card>);
    expect(screen.getByText('Card Content')).toBeInTheDocument();
  });

  it('applies default variant styles', () => {
    const { container } = render(<Card>Default Card</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('bg-[var(--bg-panel)]');
  });

  it('applies dossier variant styles', () => {
    const { container } = render(<Card variant="dossier">Dossier Card</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('bg-[var(--bg-panel-alt)]');
  });

  it('applies classified variant styles', () => {
    const { container } = render(<Card variant="classified">Classified Card</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('bg-[var(--bg-panel)]');
  });

  it('applies card-hover class when hoverable', () => {
    const { container } = render(<Card hoverable>Hoverable Card</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('card-hover');
  });

  it('calls onClick handler when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    render(<Card onClick={handleClick}>Clickable Card</Card>);
    
    await user.click(screen.getByText('Clickable Card'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies cursor-pointer when onClick is provided', () => {
    const { container } = render(<Card onClick={() => {}}>Clickable Card</Card>);
    const card = container.firstChild as HTMLElement;
    expect(card).toHaveClass('cursor-pointer');
  });
});
