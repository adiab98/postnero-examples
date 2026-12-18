# Postnero TikTok scheduling examples

Use [Postnero](https://postnero.com/) with a browser or your own agent. Free includes one connected profile and 10 posts per UTC calendar month. These examples make no publishing requests.

## Check a slot with Node.js 20 or newer

1. Connect a TikTok profile in [Settings](https://postnero.com/settings). Create a private key in [Agent setup](https://postnero.com/setup#agent). It can act on your account. Keep it out of source files and chats.
2. Set POSTNERO_API_KEY through a local secret manager. Run `node check.mjs` to count the connected production profiles.
3. Run `node check.mjs 2027-06-05T16:30:00Z 1` with your own future time. The last argument selects a profile by its one-based order in the API response. Only use this example with one profile if the order is uncertain.
4. Read allowed and nextAvailableAt. This estimate does not reserve a slot. Recheck the profile and audience at review.

## Connect an agent

Use [the setup guide](https://postnero.com/connect-agents) and [API reference](https://postnero.com/docs/api). The Streamable HTTP endpoint is https://postnero.com/mcp with an Authorization header containing Bearer, a space and the private key. Use your client's protected settings. For Codex add this to ~/.codex/config.toml and restart with the environment variable available.

```toml
[mcp_servers.postnero]
url = "https://postnero.com/mcp"
bearer_token_env_var = "POSTNERO_API_KEY"
```

For a private custom GPT, import chatgpt.json as an Action. Set API key authentication and Bearer in the editor. Keep the GPT private. The schema exposes two GET operations. Your underlying key has broader access. Revoke it when finished.

## Reusable prompts

- Queue review. “Call list_posts_page with status scheduled and limit 10. Report gaps in my time zone. Make no changes.”
- Draft. “Ask for my topic, then propose three slides with one practical example. Wait for approval before creating a draft. Stop at preview.”
- Delivery. “Look up the existing post using get_publish_status. Summarize its status. Never retry or duplicate it.”
- Planning. “Use list_tiktok_accounts and ask which profile I mean. Call check_posting_time with an explicit UTC timestamp. Suggest an opening and wait for my decision.”

Postnero limits each TikTok profile to 12 posts in any rolling 24 hours. TikTok can impose lower limits. Review the actual media, profile, caption, visibility, disclosures and time before authorizing any publish action.
