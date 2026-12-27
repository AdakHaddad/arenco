type IllustrationName = "coffee" | "cendol" | "pancake" | "cooking" | "spoon" | "fridge" | "whatsapp";

export default function Illustration({ name }: { name: IllustrationName }) {
  const drawings: Record<IllustrationName, React.ReactNode> = {
    coffee: <>
      <path d="M24 30h40l-5 31H30zM64 35h5c10 0 9 15-7 15M21 65h45M33 24c-5-5 5-7 0-13M45 24c-5-5 5-7 0-13M28 39h33" />
    </>,
    cendol: <>
      <path d="M16 40h56c-3 17-14 25-28 25S19 57 16 40ZM25 65h38M22 38c1-8 8-13 15-12 4-10 18-10 24 0 5 0 9 5 10 12M29 32l5-3m8 7 6-4m7-2 5 3M54 24l9-13" />
    </>,
    pancake: <>
      <ellipse cx="44" cy="57" rx="30" ry="8" /><path d="M18 50c0-5 12-9 26-9s26 4 26 9v5M18 50v5M20 40c0-5 11-9 24-9s24 4 24 9-11 9-24 9-24-4-24-9ZM20 40v7m48-7v7M37 31l7-5 9 3-7 5zM30 36c4 4 12 2 15 6v6" />
    </>,
    cooking: <>
      <path d="M17 34h54v12c0 13-9 19-27 19s-27-6-27-19zM15 34h58M17 39H9v8h9m53-8h8v8h-9M23 29c4-7 13-11 21-11s17 4 21 11zM39 18v-4h10v4M31 70h26" />
    </>,
    spoon: <>
      <path d="M17 65l30-29c-2-7 3-16 11-19 7-3 13 0 13 6 0 9-9 16-18 16L23 70zM52 29c3-5 8-8 13-8" />
    </>,
    fridge: <>
      <rect x="25" y="10" width="38" height="61" rx="5" /><path d="M25 34h38M32 21v7m0 13v11M31 71v4m26-4v4" />
    </>,
    whatsapp: <>
      <path d="M16 68l4-15a28 28 0 1 1 11 11z" /><path d="M34 27c-4 4 0 13 8 20s16 9 20 4l2-5-10-5-4 4c-5-2-10-6-12-11l4-4-5-8z" />
    </>,
  };
  return (
    <svg viewBox="0 0 88 80" aria-hidden="true" className="illustration" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      {drawings[name]}
    </svg>
  );
}

export function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 15 15 5M6 5h9v9" />
    </svg>
  );
}
