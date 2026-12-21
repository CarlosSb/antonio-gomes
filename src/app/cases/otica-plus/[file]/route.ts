import { oticaPlusScreenshots } from "@/content/otica-plus-screenshots";

// Serve as capturas do ÓticaPlus nos caminhos /cases/otica-plus/*.png.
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
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
