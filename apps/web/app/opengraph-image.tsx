import { ImageResponse } from "next/og";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        tw="flex w-full h-full flex-col items-center justify-center p-10 bg-[#174D35]"
      >
        <div tw="flex flex-col items-center text-center">
          <h1 tw="text-[64px] font-bold text-[#F7F5EC] leading-tight mb-6">
            Farm Lift International
          </h1>
          <p tw="text-[32px] text-[#C5A45A] font-semibold">
            Empowering Farmers. Transforming East Africa.
          </p>
          <p tw="text-[20px] text-[#F7F5EC]/80 mt-8">
            Agriculture Support · Blaine, Minnesota
          </p>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
