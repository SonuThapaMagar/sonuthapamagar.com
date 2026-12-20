import { ratelimit } from "../lib/rate-limit.js";
import { embedQuery, generateAnswer } from "../lib/gemini.js";
import { searchKnowledge } from "../lib/pinecone.js";

const FALLBACK_ANSWER =
  "I don't have that information right now. You can contact Sonu at sonumagar787@gmail.com or visit https://sonutmagar.com.np.";

interface ChatRequestBody {
  question: string;
}

interface ChatError extends Error {
  status?: number;
  code?: number | string;
}

export async function POST(request: Request): Promise<Response> {
  // 1. Identify the visitor.
  const forwardedFor = request.headers.get("x-forwarded-for");
  const visitorIP = forwardedFor?.split(",")[0]?.trim();

  if (!visitorIP) {
    return Response.json(
      { success: false, message: "Unable to identify visitor." },
      { status: 503 },
    );
  }

  try {
    // 2. Check the visitor's request limit.
    const { success, limit, remaining } = await ratelimit.limit(visitorIP);

    const rateLimitHeaders = {
      "X-RateLimit-Limit": String(limit),
      "X-RateLimit-Remaining": String(remaining),
    };

    if (!success) {
      return Response.json(
        {
          success: false,
          message: "Too many requests. Please try again later.",
        },
        {
          status: 429,
          headers: rateLimitHeaders,
        },
      );
    }

    // 3. Read and validate the request body.
    const body: unknown = await request.json();

    if (typeof body !== "object" || body === null || !("question" in body)) {
      return Response.json(
        {
          success: false,
          message: "Please provide a valid question.",
        },
        {
          status: 400,
          headers: rateLimitHeaders,
        },
      );
    }

    const { question } = body as ChatRequestBody;

    if (
      typeof question !== "string" ||
      !question.trim() ||
      question.length > 1000
    ) {
      return Response.json(
        {
          success: false,
          message: "Please provide a question (maximum 1000 characters).",
        },
        {
          status: 400,
          headers: rateLimitHeaders,
        },
      );
    }

    const trimmedQuestion = question.trim();

    // 4. Convert the question into a Gemini embedding.
    const embedding = await embedQuery(trimmedQuestion);

    // 5. Retrieve relevant knowledge from Pinecone.
    const matches = await searchKnowledge(embedding);

    // 6. Return fallback if nothing was retrieved.
    if (matches.length === 0) {
      return Response.json(
        {
          success: true,
          answer: FALLBACK_ANSWER,
        },
        { headers: rateLimitHeaders },
      );
    }

    // 7. Generate an answer using retrieved knowledge only.
    const answer = await generateAnswer(trimmedQuestion, matches);

    return Response.json(
      {
        success: true,
        answer,
      },
      { headers: rateLimitHeaders },
    );
  } catch (error: unknown) {
    const apiError = error as ChatError;

    // Handle Gemini free-tier quota errors.
    if (apiError.status === 429 || apiError.code === 429) {
      return Response.json(
        {
          success: false,
          message: "The chatbot is busy right now. Please try again shortly.",
        },
        { status: 429 },
      );
    }

    // Log technical details on the server.
    console.error("Chat API error:", error);

    return Response.json(
      {
        success: false,
        message: "Something went wrong. Please try again later.",
      },
      { status: 500 },
    );
  }
}
