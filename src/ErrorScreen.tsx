import React from 'react';

// Shown instead of a blank page when something in the interface breaks. Nothing is sent anywhere: the technical line is only
// on the screen, so a student can show it to the teacher. Saved progress is not touched.
interface Props { children: React.ReactNode; /** true: only the page area is replaced, the menu keeps working */ inPage?: boolean }
export class ErrorScreen extends React.Component<Props, { error: Error | null }> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: unknown) { return { error: error instanceof Error ? error : new Error(String(error)) }; }
  render() {
    const { error } = this.state;
    if (!error) return this.props.children;
    const inPage = !!this.props.inPage;
    return (
      <div role="alert" style={inPage ? undefined : { minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 20, background: '#F3F8FB', color: '#0C2A38' }}>
        <div className="card flex flex-col gap-3" style={{ maxWidth: 520 }}>
          <h1 className="h2">This page did not open</h1>
          <p className="small">Something went wrong on our side. Work that was already saved is safe. Reload the page; if it happens again, tell your teacher what you were doing.</p>
          <div className="flex gap-2 flex-wrap">
            <button type="button" className="btn btn-p" onClick={() => window.location.reload()}>Reload the page</button>
            <button type="button" className="btn" onClick={() => { window.location.hash = '#home'; if (!inPage) window.location.reload(); }}>Go to Home</button>
          </div>
          <p className="muted tiny" style={{ overflowWrap: 'anywhere' }}>For support: {String(error.message || error.name).slice(0, 200)}</p>
        </div>
      </div>
    );
  }
}
