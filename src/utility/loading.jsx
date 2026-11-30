// Loading states per docs/patterns/empty-loading-error-states.md: data the screen
// needs is one line of text where the content will appear, announced politely.
// A spinner appears only inside the button that started a request.

export function LoadingLine({ children }) {
    return (
        <p role="status" aria-live="polite" className="text-body text-text-muted">
            {children}
        </p>
    );
}

export function Spinner() {
    return <span aria-hidden="true" className="ybz-spinner inline-block shrink-0" />;
}
