import { useState } from "react";
import { ImageOff } from "lucide-react";

// A fixed frame with object-cover, so photos of any aspect ratio and host line up.
// The recessed ground shows while the photo loads; a broken or missing photo
// becomes a quiet text fallback in the same frame.
export default function AnimalImage({
    src,
    alt = "",
    className = "",
    loading = "lazy",
    position = "50% 40%",
    compact = false,
}) {
    return (
        <div className={`relative overflow-hidden bg-bg-recessed ${className}`}>
            {src ? (
                <Photo key={src} src={src} alt={alt} loading={loading} position={position} compact={compact} />
            ) : (
                <Fallback alt={alt} compact={compact} />
            )}
        </div>
    );
}

function Photo({ src, alt, loading, position, compact }) {
    const [failed, setFailed] = useState(false);
    if (failed) return <Fallback alt={alt} compact={compact} />;

    return (
        <img
            src={src}
            alt={alt}
            loading={loading}
            decoding="async"
            onError={() => setFailed(true)}
            style={{ objectPosition: position }}
            className="absolute inset-0 size-full object-cover"
        />
    );
}

function Fallback({ alt, compact }) {
    return (
        <div
            role={alt ? "img" : undefined}
            aria-label={alt ? `${alt}, photo unavailable` : undefined}
            aria-hidden={alt ? undefined : "true"}
            className="absolute inset-0 flex flex-col items-center justify-center gap-stack-sm text-text-muted"
        >
            <ImageOff
                aria-hidden="true"
                strokeWidth={1.75}
                className={compact ? "size-icon-button" : "size-5"}
            />
            {!compact && <span className="text-caption">No photo</span>}
        </div>
    );
}
