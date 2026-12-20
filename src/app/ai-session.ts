/** One way into AI from the editor and the start screen: consent before site texts leave the device, a client built
 * from the current settings (never a stale copy), and cancellation. AiClient.chat fails closed on its own as well. */
import { AiClient } from '../ai/client';
import { aiConsentHost } from '../ai/consent';
import { workspaceDialog } from '../workspace/workspace-dialog.js';
import { getState, saveSettings } from './store';
import { pick } from './i18n';

/** Asks once per third-party host; false = the user declined and nothing is sent. Local servers never ask. */
export async function allowAiSend(): Promise<boolean> {
  const { ai, lang } = getState();
  const host = aiConsentHost(ai);
  if (!host) return true;
  const ok = await workspaceDialog(pick(lang, `Тексты вашего сайта будут отправлены на сторонний сервер ${host} и обработаны по его условиям. Отправить?`, `Your site texts will be sent to the third-party server ${host} and processed under its terms. Send them?`));
  if (!ok) return false;
  await saveSettings({ ai: { ...getState().ai, consentedHost: host } });
  return true;
}

/** A client for the current settings, after consent; null when the user declined. */
export async function openAi(): Promise<AiClient | null> {
  if (!await allowAiSend()) return null;
  return new AiClient(getState().ai, getState().platform!.http);
}

/** Forget the key and every consent on this device. */
export async function forgetAiKey(): Promise<void> {
  const { apiKey: _key, keyHost: _keyHost, consentedHost: _host, ...rest } = getState().ai;
  await saveSettings({ ai: rest });
}
