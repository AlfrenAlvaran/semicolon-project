// Lightweight charts with no chart library. Each one has a text summary for screen readers.

type SeriesProps = {
  values: number[];
  labels: string[];
  ariaLabel: string;
  height?: number;
};

export function BarChart({ values, labels, ariaLabel, height = 200 }: SeriesProps) {
  const max = Math.max(...values, 1);
  return (
    <div>
      <div
        role="img"
        aria-label={ariaLabel}
        className="flex items-end gap-[3px] border-b border-line"
        style={{ height }}
      >
        {values.map((v, i) => (
          <div
            key={i}
            title={`${labels[i]}: ${v.toLocaleString()}`}
            className="min-w-0 flex-1 rounded-t-[3px] bg-cobalt hover:bg-cobalt-dark"
            style={{ height: `${(v / max) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[0.8rem] text-ink-soft">
        <span>{labels[0]}</span>
        <span>Peak {max.toLocaleString()}</span>
        <span>{labels[labels.length - 1]}</span>
      </div>
    </div>
  );
}

export function LineChart({ values, labels, ariaLabel, height = 200 }: SeriesProps) {
  const w = 600;
  const max = Math.max(...values, 1);
  const step = values.length > 1 ? w / (values.length - 1) : w;
  const pts = values.map((v, i) => `${(i * step).toFixed(1)},${(height - 8 - (v / max) * (height - 16)).toFixed(1)}`);
  const area = `0,${height} ${pts.join(" ")} ${w},${height}`;
  return (
    <div>
      <svg
        role="img"
        aria-label={ariaLabel}
        viewBox={`0 0 ${w} ${height}`}
        preserveAspectRatio="none"
        className="w-full border-b border-line"
        style={{ height }}
      >
        <polygon points={area} fill="#2d54e8" fillOpacity="0.1" />
        <polyline
          points={pts.join(" ")}
          fill="none"
          stroke="#2d54e8"
          strokeWidth="2.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="mt-2 flex justify-between text-[0.8rem] text-ink-soft">
        <span>{labels[0]}</span>
        <span>Peak {max.toLocaleString()}</span>
        <span>{labels[labels.length - 1]}</span>
      </div>
    </div>
  );
}

export function HBars({
  items,
  suffix = "",
  max,
}: {
  items: { label: string; value: number }[];
  suffix?: string;
  max?: number;
}) {
  const top = max ?? Math.max(...items.map((i) => i.value), 1);
  return (
    <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
      {items.map((it) => (
        <li key={it.label}>
          <div className="mb-1 flex justify-between text-[0.95rem]">
            <span className="font-medium">{it.label}</span>
            <span className="font-semibold tabular-nums">
              {it.value.toLocaleString()}
              {suffix}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-paper-2">
            <div className="h-full rounded-full bg-cobalt" style={{ width: `${(it.value / top) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}
