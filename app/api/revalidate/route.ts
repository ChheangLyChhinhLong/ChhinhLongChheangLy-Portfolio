import { sanityHookSecret } from "@/lib/server-env";
import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const revalidate = 0;
export const maxDuration = 10; // កំណត់ maxDuration ត្រង់នេះសម្រាប់ Vercel Serverless Function

const tagsByDocumentType: Record<string, string[]> = {
  Post: ["Post"],
  author: ["Post"],
  project: ["project"],
  photo: ["photo"],
  profile: ["profile"],
  job: ["job"],
  heroe: ["heroe"],
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getDocumentTypes(body: unknown) {
  if (!isRecord(body)) return [];

  return [...new Set(
    [body, body.before, body.after, body.document]
      .filter(isRecord)
      .map((document) => document._type)
      .filter((type): type is string => typeof type === "string"),
  )];
}

export async function POST(req: NextRequest) {
  if (!sanityHookSecret) {
    console.error("SANITY_HOOK_SECRET is not configured");
    return NextResponse.json(
      { error: "Revalidation webhook is not configured." },
      { status: 503 },
    );
  }

  try {
    const { body, isValidSignature } = await parseBody<unknown>(
      req,
      sanityHookSecret,
    );

    if (!isValidSignature) {
      return new Response("Invalid Signature", { status: 401 });
    }

    const documentTypes = getDocumentTypes(body);
    if (!documentTypes.length) {
      return new Response("Bad Request", { status: 400 });
    }

    const tags = [
      ...new Set(documentTypes.flatMap((type) => tagsByDocumentType[type] ?? [])),
    ];
    for (const tag of tags) {
      revalidateTag(tag);
    }

    return NextResponse.json({
      status: 200,
      revalidated: tags.length > 0,
      now: Date.now(),
      tags,
    });
  } catch (error: unknown) {
    console.error(error);
    return new Response(
      error instanceof Error ? error.message : "Unable to revalidate content",
      { status: 500 },
    );
  }
}