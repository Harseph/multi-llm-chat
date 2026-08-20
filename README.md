# Multi-LLM Chat

An open-source AI chat application built with Next.js and TypeScript, designed to support multiple LLM providers through a simple web interface.

The current version includes a working **OrcaRouter integration**, with additional providers planned.

## Features

* Simple AI chat interface
* OrcaRouter API integration
* OpenAI-compatible API architecture
* Multiple-provider selector
* Server-side API key handling
* Conversation history during the current session
* Loading and error states
* Request timeout handling
* TypeScript
* Tailwind CSS
* Next.js App Router

## Current Provider Support

| Provider   | Status     |
| ---------- | ---------- |
| OrcaRouter | ✅ Working  |
| OpenAI     | 🚧 Planned |
| Anthropic  | 🚧 Planned |
| Gemini     | 🚧 Planned |

At the moment, only **OrcaRouter** is connected to the backend API.

## OrcaRouter Integration

This project uses OrcaRouter as its first LLM provider.

OrcaRouter provides an OpenAI-compatible API that can route requests to different AI models.

Current API endpoint:

```text
https://api.orcarouter.ai/v1/chat/completions
```

The development version currently uses the free DeepSeek model:

```text
deepseek/deepseek-v4-flash-free
```

The API key is handled only on the server and is never exposed to the browser.

## Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* OrcaRouter API

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Harseph/multi-llm-chat.git
```

Enter the project directory:

```bash
cd multi-llm-chat
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create an OrcaRouter API key

Create an OrcaRouter account and generate an API key.

Then create a file named:

```text
.env.local
```

Add your API key:

```env
ORCAROUTER_API_KEY=your_orcarouter_api_key_here
```

Never commit your real API key to GitHub.

`.env.local` is ignored by Git.

### 4. Start the development server

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## How It Works

The request flow is:

```text
Browser
   ↓
Multi-LLM Chat UI
   ↓
Next.js /api/chat
   ↓
OrcaRouter API
   ↓
LLM
   ↓
Response displayed in the chat
```

The frontend sends conversation messages to:

```text
/api/chat
```

The Next.js server then securely sends the request to OrcaRouter using the API key stored in `.env.local`.

This prevents the API key from being exposed in client-side JavaScript.

## Project Structure

```text
multi-llm-chat/
├── public/
├── src/
│   └── app/
│       ├── api/
│       │   └── chat/
│       │       └── route.ts
│       ├── globals.css
│       ├── layout.tsx
│       └── page.tsx
├── .gitignore
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## API Route

The OrcaRouter integration is implemented in:

```text
src/app/api/chat/route.ts
```

The API route:

1. Receives conversation messages from the frontend.
2. Reads the OrcaRouter API key from the server environment.
3. Sends the request to OrcaRouter.
4. Receives the LLM response.
5. Returns the response to the frontend.

A request timeout is included so unsuccessful requests do not wait indefinitely.

## Security

API keys should never be placed directly inside frontend code.

This project stores the OrcaRouter API key in:

```text
.env.local
```

and accesses it only from the server-side API route.

Do not commit `.env.local` or any real API credentials.

## Roadmap

Planned improvements include:

* [ ] OpenAI integration
* [ ] Anthropic integration
* [ ] Gemini integration
* [ ] Dynamic OrcaRouter model selector
* [ ] Streaming responses
* [ ] Markdown rendering
* [ ] Code syntax highlighting
* [ ] Persistent conversation history
* [ ] Better mobile support
* [ ] Improved error handling
* [ ] Provider-specific settings

## Contributing

Contributions, bug reports, and feature suggestions are welcome.

You can open an issue or submit a pull request through GitHub.

## License

This project is licensed under the MIT License.
