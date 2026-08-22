type ScrollApi = {
  scrollTo: (
    target: number,
    options?: { duration?: number; immediate?: boolean },
  ) => void;
};

let api: ScrollApi | null = null;

export function setScrollApi(next: ScrollApi | null) {
  api = next;
}

export function scrollToProgress(progress: number, duration = 1.35) {
  const max = Math.max(
    document.documentElement.scrollHeight - window.innerHeight,
    0,
  );
  const top = max * Math.min(Math.max(progress, 0), 1);

  if (api) {
    api.scrollTo(top, { duration });
    return;
  }

  window.scrollTo({ top, behavior: 'smooth' });
}

export function scrollToNextScene(currentProgress: number) {
  const stops = [0, 0.22, 0.44, 0.66, 0.88, 1];
  const next = stops.find((s) => s > currentProgress + 0.04) ?? 1;
  scrollToProgress(next);
}
