import { useMatches } from 'react-router';

/**
 * Exported by a route module as `handle` to say how the main area of the admin layout holds its page: `frame` for a
 * page that fills the area and scrolls a part of itself, such as the assistant chat. Without it the area scrolls.
 */
export type ShellHandle = { readonly shell: 'frame' };

export type RouteShell = 'page' | 'frame';

function hasFrame(handle: unknown): handle is ShellHandle {
  return typeof handle === 'object' && handle !== null && 'shell' in handle && handle.shell === 'frame';
}

/** `frame` when a matched route asks for it with `handle.shell`, otherwise `page`. */
export function useRouteShell(): RouteShell {
  return useMatches().some(({ handle }) => hasFrame(handle)) ? 'frame' : 'page';
}
