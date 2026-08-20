import { NextResponse } from "next/server";

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
};

export async function POST(request: Request) {
  const controller = new AbortController();

  const timeout = setTimeout(() => {
    controller.abort();
  }, 30000);

  try {
    const apiKey = process.env.ORCAROUTER_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "ORCAROUTER_API_KEY is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const messages: ChatMessage[] = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages are required." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://api.orcarouter.ai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "deepseek/deepseek-v4-flash-free",
          messages,
          max_tokens: 300,
        }),
        signal: controller.signal,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("OrcaRouter error:", data);

      return NextResponse.json(
        {
          error:
            data?.error?.message ||
            "OrcaRouter request failed.",
        },
        { status: response.status }
      );
    }

    const message = data?.choices?.[0]?.message?.content;

    if (!message) {
      return NextResponse.json(
        { error: "No response was returned by OrcaRouter." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message,
    });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.error("OrcaRouter request timed out.");

      return NextResponse.json(
        { error: "OrcaRouter request timed out after 30 seconds." },
        { status: 504 }
      );
    }

    console.error("Chat API error:", error);

    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 }
    );
  } finally {
    clearTimeout(timeout);
  }
}