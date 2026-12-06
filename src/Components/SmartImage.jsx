import { useState  } from "react";

// Shows the image, or a friendly placeholder if the file is missing.
const SmartImage = ({ src, alt, className = "", fallbackText = "Add image" }) => {
    const [failed, setFailed] = useState(false);

    if (!src || failed) {
        return (
            <div
                className={`flex items-center justify-center bg-slate-200 text-slate-500 text-sm font-medium ${className}`}
            >
                {fallbackText}
            </div>
        );
    }

    return (
        <img
            src={encodeURI(src)}
            alt={alt}
            className={className}
            loading="lazy"
            onError={() => setFailed(true)}
        />
    );
};

export default SmartImage;
