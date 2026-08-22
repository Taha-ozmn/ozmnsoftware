type Listener = (progress: number) => void;

let progress = 0;
const listeners = new Set<Listener>();

export const progressStore = {
  get() {
    return progress;
  },
  set(next: number) {
    const clamped = Math.min(Math.max(next, 0), 1);
    if (clamped === progress) return;
    progress = clamped;
    listeners.forEach((listener) => listener(progress));
  },
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
