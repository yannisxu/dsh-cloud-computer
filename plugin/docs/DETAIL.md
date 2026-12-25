# Cloud Computer

Adds a **Cloud Computer** entry to the DSH left sidebar. The panel opens in the existing main area; **Back to conversation** returns to the current DSH session.

## Sign in and persistence

Select **Sign in with Feishu**. The plugin starts a temporary loopback callback and asks the Miaoda-hosted service to complete Feishu login. The resulting personal Bearer session is stored in DSH's credential service, not in plugin UI code or `cordis.patch.yml`. It survives Host restarts until it expires, is rejected, or is removed from DSH credential storage.

Tasks, messages, and execution events are stored in the plugin's Miaoda PostgreSQL database. They are not kept in a local SQLite database. The selected conversation and sidebar preference are saved per DSH user; reopening the panel restores the last conversation after authentication.

## Chat and history

- Use the bottom composer to start a conversation or send a follow-up. Enter sends; Shift+Enter inserts a newline.
- The Managed Agents environment includes `lark-cli`. Before the first new task, each user authorizes access to their own Feishu data. The composer preserves the draft and only the explicit **Retry after authorization** action retries it.
- Each user receives an independent Ark Vault and `env_oauth` credential. The Agent uses `--as user`; access tokens, refresh tokens, and the app secret are neither stored in the Cloud Computer database nor exposed as plaintext inside the sandbox.
- The current authorization covers read-only document, wiki, Drive metadata, and calendar scenarios. Existing Sessions have no personal Vault binding; start a new task after authorization to use Feishu data.
- Follow-ups reuse the same Ark Managed Agents Session and its multi-turn context.
- On wide screens, the history sidebar stays open while selecting or creating conversations. The header omits the duplicate **Chat history** control while the sidebar is open and exposes it again after the sidebar is collapsed. On narrow screens it becomes an overlay and closes after selection.
- **New chat** starts a fresh cloud Session; selecting the **Cloud Computer** title also returns to a new chat. The account cluster brings together the avatar, name, and connection state.
- Expand **Execution Trace** at the bottom of the conversation to inspect the current turn's task, timing, usage, and output before Task/Session IDs, raw errors, and the full event ledger. Follow-ups use `turn_started_at` and the recorded event anchor, so previous-turn output and tokens are not mixed into the current turn. Session-cumulative `session.usage` is never summed as current-turn usage.
- Timing comes from recorded task timestamps. Usage covers current-turn event, tool-call, and Agent-output counts, aggregating the actual per-request `span.model_request_end.model_usage` token details. Missing token details are explicit and no cost is estimated.
- Miaoda supports HTTP polling but not SSE in this implementation. The plugin refreshes the selected conversation every 3 seconds while the page is visible and keeps cursor-based incremental event reads.
- The scheduled cloud recovery runs at most every 30 minutes; keep the conversation open for fastest progress updates.

## Requirements and limits

- DSH `0.3.0-rc.1` is required by the declared `engines.dsh` range.
- Network access to the configured Miaoda service and Feishu login are required. No local Cloud Agent server or SQLite database is needed.
- One active turn per conversation. Wait for the current response before sending a follow-up.
- Task cancellation, artifact download, and tool approval UI are not included.
- Removing or disabling the bundle removes its DSH routes, sidebar entry, and local UI state integration. Cloud tasks and history remain in Miaoda until separately deleted.
