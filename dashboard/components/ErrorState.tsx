export function ErrorState({ message }: { message: string }) {
  return (
    <div
      className="rounded border border-amber-900/50 bg-amber-950/30 px-3 py-2 text-sm text-amber-200"
      role="alert"
    >
      {message}
    </div>
  );
}