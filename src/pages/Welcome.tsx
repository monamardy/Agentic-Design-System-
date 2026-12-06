import { Button, SignInButton } from '../components';
import { DeviceFrame } from './DeviceFrame';

// 01 Welcome (Figma 121:5623), built from docs/patterns.md.
export function Welcome() {
  return (
    <DeviceFrame current="#welcome">
      <main>
        <div className="welcome__hero">
          <img className="welcome__photo" src="/photos/614b9eea.jpg" alt="A dhow on clear water in a mountain cove at sunset" />
          <div className="welcome__scrim" aria-hidden="true" />
          <div className="welcome__brand">
            <h1 className="welcome__wordmark">Nuzul</h1>
            <p className="welcome__tagline">Places to stay you will remember</p>
          </div>
        </div>

        <section className="welcome__sheet" aria-label="Sign in">
          <div className="welcome__options">
            <SignInButton provider="Apple" />
            <SignInButton provider="Google" />
            <SignInButton provider="Email" />
          </div>
          <Button size="md" hierarchy="Link Color" onClick={() => (window.location.hash = '#explore')}>Explore first</Button>
          <p className="welcome__terms">By continuing you agree to the Terms and the Privacy Policy.</p>
        </section>
      </main>
    </DeviceFrame>
  );
}
