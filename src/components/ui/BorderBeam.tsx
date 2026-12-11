// Adapted from Magic UI BorderBeam (MIT)
interface BorderBeamProps {
  color?: string;
}

export function BorderBeam({ color = '#fb7185' }: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 rounded-3xl p-[1.5px] [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask-composite:exclude]"
    >
      <div
        className="absolute inset-[-100%] animate-[spin_4.5s_linear_infinite] motion-reduce:animate-none"
        style={{
          background: `conic-gradient(from 0deg, transparent 0deg 290deg, ${color} 335deg, #ffffff 355deg, transparent 360deg)`,
        }}
      />
    </div>
  );
}
