import heroSavannah from "@/assets/hero-savannah.jpg";
import coastDiani from "@/assets/coast-diani.jpg";
import mountainKenya from "@/assets/mountain-kenya.jpg";
import savannahMp4 from "@/assets/video/savannah-loop.mp4.asset.json";
import savannahWebm from "@/assets/video/savannah-loop.webm.asset.json";
import coastMp4 from "@/assets/video/coast-loop.mp4.asset.json";
import coastWebm from "@/assets/video/coast-loop.webm.asset.json";

export const media = {
  heroSavannah,
  coastDiani,
  mountainKenya,
  savannahVideo: { mp4: savannahMp4.url, webm: savannahWebm.url },
  heroPoster: "/videos/hero-poster.jpg",
  heroVideo: { mp4: "/videos/hero-video.mp4" },
  coastVideo: { mp4: coastMp4.url, webm: coastWebm.url },
};
