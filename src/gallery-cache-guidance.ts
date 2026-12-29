import { messages } from "./i18n";

export interface GalleryCacheGuidance {
  title: string;
  introduction: string;
  steps: string[];
  warningStepIndex: number;
}

export function getGalleryCacheGuidance(
  isAndroidApp: boolean
): GalleryCacheGuidance | null {
  if (!isAndroidApp) {
    return null;
  }

  const text = messages();
  return {
    title: text.cacheTitle,
    introduction: text.cacheIntroduction,
    steps: text.cacheSteps,
    warningStepIndex: 3
  };
}
