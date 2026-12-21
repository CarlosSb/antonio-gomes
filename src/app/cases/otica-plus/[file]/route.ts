import { oticaPlusScreenshots } from "@/content/otica-plus-screenshots";

// Serve as mídias do ÓticaPlus (vídeo demo MP4 + PNGs) em /cases/otica-plus/*.
// Os PNGs vão embutidos em base64 porque o conector do GitHub grava
// binários como texto (mesmo padrão da rota resume-pt.pdf).
export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(oticaPlusScreenshots).map((file) => ({ file }));
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> },
) {
  const { file } = await params;
  const base64 = oticaPlusScreenshots[file];
  if (!base64) {
    return new Response("Not found", { status: 404 });
  }
  return new Response(Buffer.from(base64, "base64"), {
    headers: {
      "Content-Type": file.endsWith(".mp4") ? "video/mp4" : file.endsWith(".gif") ? "image/gif" : "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
