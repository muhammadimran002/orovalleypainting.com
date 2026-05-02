import { useMemo, useState } from "react";

const images = [
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/images/1777502041842-91-WhatsApp%20Image%202026-04-29%20at%2017.24.23%20(6).jpeg",
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/images/1777502041209-489-WhatsApp%20Image%202026-04-29%20at%2017.24.23%20(5).jpeg",
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/images/1777502040812-378-WhatsApp%20Image%202026-04-29%20at%2017.24.23%20(4).jpeg",
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/images/1777502040442-293-WhatsApp%20Image%202026-04-29%20at%2017.24.23%20(3).jpeg",
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/images/1777481198026-991-IMG_2715.jpeg",
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/images/1777481196900-618-IMG_2711.jpeg",
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/images/1777481195774-831-IMG_2716.jpeg",
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/images/1777481194647-417-IMG_2714.jpeg",
];

const videos = [
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/videos/1777502025303-632-WhatsApp%20Video%202026-04-29%20at%2017.26.09.mp4",
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/videos/1777502023519-42-WhatsApp%20Video%202026-04-29%20at%2017.26.05.mp4",
  "https://sbdjxsxpkgngbkdabugx.supabase.co/storage/v1/object/public/client-media/oro-valley-painting/videos/1777502021306-129-WhatsApp%20Video%202026-04-29%20at%2017.24.16.mp4",
];

const GalleryEmbed = () => {
  const [tab, setTab] = useState<"images" | "videos">("images");
  const media = useMemo(() => (tab === "images" ? images : videos), [tab]);

  return (
    <section className="section-padding">
      <div className="container-max">
        <div className="mb-6 inline-flex gap-2 rounded-xl bg-black p-1 text-sm">
          <button className={`rounded-lg px-4 py-2 ${tab === "images" ? "bg-white text-black" : "text-white/70"}`} onClick={() => setTab("images")}>
            Photos ({images.length})
          </button>
          <button className={`rounded-lg px-4 py-2 ${tab === "videos" ? "bg-white text-black" : "text-white/70"}`} onClick={() => setTab("videos")}>
            Videos ({videos.length})
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {media.map((src) => (
            <div key={src} className="overflow-hidden rounded-lg bg-black/10">
              {tab === "images" ? (
                <img src={src} alt="Painting project photo" className="h-full w-full object-cover" loading="lazy" />
              ) : (
                <video src={src} controls className="h-full w-full object-cover" preload="metadata" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GalleryEmbed;
