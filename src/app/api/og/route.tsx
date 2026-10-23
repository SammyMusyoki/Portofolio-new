import { NextRequest } from "next/server";
import { ImageResponse } from "next/og";
import { siteMetadata } from "@/config/site-metadata";

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = req.nextUrl;
        const title = searchParams.get("title");

        if (!title) {
            return new Response('No title Provided', {status: 400});
        }

        const heading = title.length > 140 ? `${title.substring(0, 140)}...` : title;

        return new ImageResponse(
          (
            <div tw="flex relative flex-col p-12 w-full h-full items-start text-black bg-white">
              <div tw="flex items-center">
                <p tw="font-bold text-2xl">{siteMetadata.title}</p>
              </div>
              <div tw="flex flex-col flex-1 py-10">
                <div tw="flex text-xl uppercase font-bold tracking-tight">
                  BLOG POST
                </div>
                <div tw="flex font-bold text-[50px]">{heading}</div>
              </div>
              <div tw="flex items-center w-full justify-between">
                <div tw="flex text-xl">{siteMetadata.siteUrl}</div>
                <div tw="flex items-center text-xl">
                  <div tw="flex ml-2">{siteMetadata.github}</div>
                </div>
              </div>
            </div>
          ),
          {
            width: 1200,
            height: 630,
          }
        );
    } catch {
        return new Response("Failed to generate image", { status: 500})
    }
}
