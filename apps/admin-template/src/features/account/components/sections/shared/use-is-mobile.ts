import { useMediaQuery } from '@workspace/ds/media-query';

/** The width below which the settings dialog is full screen. */
const MOBILE_QUERY = '(width < 40rem)';

/** Whether the settings dialog is full screen, so its rows stack their label above their values. */
export function useIsMobile(): boolean {
  return useMediaQuery(MOBILE_QUERY);
}
