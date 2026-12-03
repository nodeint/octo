import { expect, userEvent, waitFor, within } from 'storybook/test';

/**
 * Opens the dialog behind the trigger named `trigger` and waits until it is visible, so a story with
 * `parameters.screenshot: 'dialog'` is captured with the dialog open. A dialog renders in a portal, so it is
 * queried from the document body, not the canvas.
 */
export async function openDialog(
  canvasElement: HTMLElement,
  trigger: string,
  role: 'dialog' | 'alertdialog' = 'dialog',
): Promise<HTMLElement> {
  const body = within(canvasElement.ownerDocument.body);
  await userEvent.click(within(canvasElement).getByRole('button', { name: trigger }));
  const dialog = await body.findByRole(role);
  // The dialog fades and zooms in, so it is visible only once its animation has run.
  await waitFor(() => expect(dialog).toBeVisible());
  return dialog;
}
