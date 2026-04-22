import './MapEmbed.css';

// Uses Google Maps Embed (free, no API key required for basic place embeds)
export default function MapEmbed({ query, height = 250 }) {
    if (!query) return null;
    const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed&z=12`;

    return (
        <div className="map-embed" style={{ height }}>
            <iframe
                src={src}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${query}`}
            />
        </div>
    );
}
