import type { ButtonHTMLAttributes } from 'react';
import './SignInButton.css';

export type SignInButtonProps = {
  provider?: 'Apple' | 'Google' | 'Email';
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;

// The marks are third-party logos from Figma (142:876, 142:880), used as they are: never redrawn or recoloured.
const marks: Record<string, string | undefined> = { Apple: '/marks/apple.svg', Google: '/marks/google.svg' };

// Sign In Button: one "Continue with …" option on Welcome. Not for any other action (use Button).
export function SignInButton({ provider = 'Apple', className, type = 'button', ...rest }: SignInButtonProps) {
  const mark = marks[provider];
  return (
    <button
      type={type}
      className={['sign-in-button', `sign-in-button--${provider.toLowerCase()}`, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {mark && <img className="sign-in-button__mark" src={mark} alt="" />}
      <span>Continue with {provider === 'Email' ? 'email' : provider}</span>
    </button>
  );
}
