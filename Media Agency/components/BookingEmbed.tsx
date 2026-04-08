export function BookingEmbed() {
  const url = process.env.NEXT_PUBLIC_BOOKING_URL;

  if (!url) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-pitch/50 p-8 text-center">
        <p className="text-sm text-mist">
          Set{" "}
          <code className="rounded border border-line bg-ink px-1.5 py-0.5 text-xs text-mist">
            NEXT_PUBLIC_BOOKING_URL
          </code>{" "}
          to your Calendly or Cal.com embed link to show a live scheduler here.
        </p>
      </div>
    );
  }

  return (
    <iframe
      title="Schedule a call"
      src={url}
      className="min-h-[700px] w-full rounded-2xl border border-line bg-panel/40"
      loading="lazy"
    />
  );
}
