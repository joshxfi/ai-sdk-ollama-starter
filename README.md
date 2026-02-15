# AI SDK + Ollama Next.js Starter

A minimal chat starter built with Next.js, the Vercel AI SDK, and Ollama.
It streams responses from a local Ollama model to a simple chat UI.

## Tech Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- AI SDK (`ai` + `@ai-sdk/react`)
- `ai-sdk-ollama` provider for local model inference
- Tailwind CSS v4 + shadcn/ui components
- Biome for linting and formatting

## Prerequisites

Before running the app, make sure you have:

- Bun
- Ollama
- A local model pulled in Ollama (default in this starter is `gpt-oss:20b`)

## Quick Start

1. Create your project from this starter (choose one):

Use GitHub template:

- Click **Use this template** on GitHub
- Create your new repository
- Clone your new repository locally:

```sh
$ git clone https://github.com/<your-username>/<your-project-name>.git
$ cd <your-project-name>
```

Or clone this starter directly:

```sh
$ git clone --depth 1 https://github.com/joshxfi/ai-sdk-ollama-starter.git your-project-name
$ cd your-project-name
```

2. Install dependencies:

```sh
$ bun install
```

3. Start Ollama (if not already running):

```sh
$ ollama serve
```

4. Pull the default model used by this starter (optional):

```sh
$ ollama pull gpt-oss:20b
```

5. Start the Next.js dev server:

```sh
$ bun dev
```

6. Open http://localhost:3000

## Change the Model

Update the model name in `app/api/chat/route.ts`:

```ts
model: ollama("gpt-oss:20b");
```

For example, if you want to use another model:

```ts
model: ollama("llama3.2:3b");
```

Then pull that model locally:

```sh
$ ollama pull llama3.2:3b
```

## Available Scripts

- `bun dev`: start local development server
- `bun run build` : production build
- `bun start`: run production server
- `bun lint`: run Biome checks
- `bun format`: format code with Biome
- `bun ui:add <component>`: add shadcn/ui components
