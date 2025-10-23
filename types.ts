export type AspectRatio = '16:9' | '9:16';

// Fix: Define the AIStudio interface and window.aistudio globally to avoid type conflicts.
declare global {
    interface AIStudio {
        hasSelectedApiKey: () => Promise<boolean>;
        openSelectKey: () => Promise<void>;
    }

    interface Window {
        aistudio: AIStudio;
    }
}
