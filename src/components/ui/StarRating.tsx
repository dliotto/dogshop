import { Star } from 'lucide-react';

interface Props {
  rating: number;
  size?: number;
  showValue?: boolean;
  count?: number;
}

export default function StarRating({ rating, size = 14, showValue, count }: Props) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            size={size}
            className="stars"
            fill={i <= Math.round(rating) ? '#E8A838' : 'none'}
            strokeWidth={1.5}
          />
        ))}
      </div>
      {showValue && (
        <span style={{ color: 'var(--color-muted)', fontSize: '0.75rem', fontFamily: 'var(--font-body)' }}>
          {rating.toFixed(1)}
          {count !== undefined && ` (${count})`}
        </span>
      )}
    </div>
  );
}
