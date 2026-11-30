import { useState } from "react";
import { ImageOff } from "lucide-react";
import { imageSrc, imageSrcSet } from "../../utility/image";

// A fixed frame with object-cover, so photos of any aspect ratio and host line up.
// Photos are requested at the size they are shown at (utility/image.js): `sizes`
// says how wide the frame renders, `maxWidth` caps the largest candidate.
// The recessed ground shows while the photo loads, then the photo fades in.
// If the resized photo fails, the original URL is tried once; if that fails too,
// the frame shows a quiet text fallback.
export default function AnimalImage({
    src,
    alt = "",
    className = "",
    sizes = "100vw",
    maxWidth = 1920,
    priority = false,
    position = "50% 40%",
    compact = false,
}) {
    return (
        <div className={`relative overflow-hidden bg-bg-recessed ${className}`}>
            {src ? (
                <Photo
                    key={src}
                    src={src}
                    alt={alt}
                    sizes={sizes}
                    maxWidth={maxWidth}
                    priority={priority}
                    position={position}
                    compact={compact}
                />
            ) : (
                <Fallback alt={alt} compact={compact} />
            )}
        </div>
    );
}

function Photo({ src, alt, sizes, maxWidth, priority, position, compact }) {
    // optimized -> original -> failed
    const [stage, setStage] = useState("optimized");
    const [loaded, setLoaded] = useState(false);

    if (stage === "failed") return <Fallback alt={alt} compact={compact} />;

    const optimized = stage === "optimized";
    const url = optimized ? imageSrc(src, Math.min(maxWidth, 960)) : src;
    const srcSet = optimized ? imageSrcSet(src, maxWidth) : undefined;

    const onError = () => {
        setLoaded(false);
        setStage(optimized && url !== src ? "original" : "failed");
    };

    return (
        <img
            // A new element per stage, so the browser drops the failed srcset.
            key={stage}
            ref={(img) => {
                // Cached photos can finish before React attaches onLoad.
                if (img?.complete && img.naturalWidth > 0) setLoaded(true);
            }}
            src={url}
            srcSet={srcSet}
            sizes={srcSet ? sizes : undefined}
            alt={alt}
            width={4}
            height={3}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={onError}
            style={{ objectPosition: position }}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-(--ybz-motion-duration-layout) ease-enter ${
                loaded ? "opacity-100" : "opacity-0"
            }`}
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
