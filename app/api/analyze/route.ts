import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { documentText, question } = await req.json();

    if (!documentText || typeof documentText !== "string") {
      return NextResponse.json(
        { error: "documentText is required." },
        { status: 400 }
      );
    }
    if (!question || typeof question !== "string") {
      return NextResponse.json(
        { error: "question is required." },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        {
          error:
            "Server is missing ANTHROPIC_API_KEY. Add it to .env.local (dev) or your Vercel project's environment variables (production).",
        },
        { status: 500 }
      );
    }

    // Client is created per-request so the route can build without the key
    // present (e.g. during CI) and only fails loudly at request time.
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

    const message = await anthropic.messages.create({
      model: "claude-sonnet-5",
      max_tokens: 1024,
      system:
        "You are Ledger, a precise assistant for reading tax and financial documents. " +
        "Answer strictly using the document text provided by the user — never invent figures, " +
        "dates, or clauses that are not present. If the document does not contain enough " +
        "information to answer, say so plainly and state what is missing. When you reference " +
        "a number, quote it exactly as written in the source.",
      messages: [
        {
          role: "user",
          content: `Document:\n"""\n${documentText}\n"""\n\nQuestion: ${question}`,
        },
      ],
    });

    const answer = message.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("\n")
      .trim();

    return NextResponse.json({ answer });
  } catch (err) {
    console.error("analyze route error:", err);
    return NextResponse.json(
      { error: "Something went wrong while analyzing the document. Check server logs." },
      { status: 500 }
    );
  }
}
