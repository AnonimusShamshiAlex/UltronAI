# Ultron AI Web

A simple text chat assistant with a green Matrix-style interface. No voice, no build step.

## Features
- Chat history saved in your browser
- Streaming answers with a Stop button
- English / Russian interface (top-right corner)
- Matrix digital rain background
- Works with your own API key

## Supported APIs
| Provider | Key prefix | Model |
|---|---|---|
| Groq | `gsk_` | `openai/gpt-oss-120b` |
| OpenRouter | `sk-or-` | `openai/gpt-4o-mini` |
| OpenAI | `sk-` | `gpt-4o-mini` |

## Getting started
1. Open the site.
2. Create a key, for example at https://console.groq.com/keys
3. Choose the provider, paste the key and press **Save**.
4. Type a message.

## Commands
| Command | Action |
|---|---|
| `/new` | New chat |
| `/clear` | Clear the current chat |
| `/delete` | Delete the current chat |
| `/key` | Change the API key |
| `/site` | Open our website |
| `/help` | Show all commands |

## Deploy
Drag the project folder into Netlify. To run it locally:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Privacy
Your key and chats are stored in your browser's local storage. Messages are sent directly from your browser to the provider you choose. Do not save your key on a shared computer.

## Website
https://fleyai.base44.app/
