"use client";

import { useChat } from "@ai-sdk/react";
import { ArrowUpIcon, SquareIcon } from "lucide-react";
import { useState } from "react";
import { Streamdown } from "streamdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

export default function Chat() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, stop } = useChat();

  return (
    <div className="container h-dvh p-4 flex flex-col overflow-hidden relative mx-auto">
      <section className="overflow-y-auto pb-24 min-h-0 w-full flex flex-col gap-4 max-w-4xl mx-auto">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn({
              "bg-secondary px-4 py-2 rounded-md self-end border whitespace-pre-wrap":
                message.role === "user",
            })}
          >
            {message.parts.map((part, i) => {
              switch (part.type) {
                case "text":
                  return (
                    <Streamdown key={`${message.id}-${i}`}>
                      {part.text}
                    </Streamdown>
                  );
                default:
                  return null;
              }
            })}
          </div>
        ))}
        {status === "submitted" && (
          <div className="flex items-center">
            <Spinner className="flex-none" />
          </div>
        )}
      </section>

      <section className="flex gap-2 max-w-4xl mx-auto bg-background absolute bottom-0 left-0 right-0 w-full p-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage({ text: input });
            setInput("");
          }}
          className="bg-secondary w-full flex items-center p-2 rounded-4xl shadow-lg"
        >
          <Input
            className="focus-visible:ring-0 shadow-none border-0 bg-transparent!"
            placeholder="Ask me anything..."
            value={input}
            disabled={status === "streaming"}
            onChange={(e) => setInput(e.currentTarget.value)}
          />

          {status === "streaming" ? (
            <Button
              type="button"
              size="icon"
              onClick={async () => await stop()}
              className="rounded-full flex-none shadow-lg cursor-pointer"
            >
              <SquareIcon />
            </Button>
          ) : (
            <Button
              disabled={!input.trim() || status !== "ready"}
              type="submit"
              size="icon"
              className="rounded-full flex-none shadow-lg cursor-pointer"
            >
              <ArrowUpIcon />
            </Button>
          )}
        </form>
      </section>
    </div>
  );
}
