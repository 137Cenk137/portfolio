export default function Section({ id, title, action, children, className = '' }) {
  return (
    <section id={id} className="scroll-mt-16 border-t border-line">
      <div className={`mx-auto max-w-[1080px] px-6 py-20 sm:px-8 sm:py-[88px] ${className}`}>
        {title && (
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="text-[32px] font-semibold tracking-[-0.01em]">{title}</h2>
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
