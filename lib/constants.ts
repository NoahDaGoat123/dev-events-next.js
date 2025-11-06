// lib/constants.ts
export type EventPreview = {
  title: string;
  image: string;      // path under /public
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventPreview[] = [
  {
    image: "/images/event1.png",
    title: "React Summit US 2025",
    slug: "react-summit-us-2025",
    location: "San Francisco, CA, USA",
    date: "2025-11-07",
    time: "09:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "KubeCon + CloudNativeCon Europe 2026",
    slug: "kubecon-cloudnativecon-eu-2026",
    location: "Vienna, Austria",
    date: "2026-03-18",
    time: "10:30 AM",
  },
  {
    image: "/images/event3.png",
    title: "AWS re:Invent",
    slug: "aws-reinvent-2025",
    location: "Seattle, WA, USA",
    date: "2025-12-02",
    time: "08:30 AM",
  },
  {
    image: "/images/event4.png",
    title: "Next.js Conf 2026",
    slug: "nextjs-conf-2026",
    location: "New York, NY, USA",
    date: "2026-02-10",
    time: "02:00 PM",
  },
  {
    image: "/images/event5.png",
    title: "Google I/O",
    slug: "google-io-2026",
    location: "Mountain View, CA, USA",
    date: "2026-05-14",
    time: "09:00 AM",
  },
{
  image: "/images/event6.png",
  title: "ETHGlobal Hackathon: Paris 2026",
  slug: "ethglobal-paris-2026",
  location: "Paris, France",
  date: "2026-04-12",
  time: "10:00 AM",
},

];
