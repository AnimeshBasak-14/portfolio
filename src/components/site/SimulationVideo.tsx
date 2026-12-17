"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { personalData } from "@/data/personal";

/** Shows a still until asked to play, so YouTube loads nothing (and sets no cookies) before then. */
export const SimulationVideo = () => {
  const [playing, setPlaying] = useState(false);

  return (
    <figure>
      <div className="relative aspect-[1280/694] overflow-hidden rounded-xl bg-black">
        {playing ? (
          <iframe
            src="https://www.youtube-nocookie.com/embed/videoseries?list=PLNy_bKEJyhIM&autoplay=1"
            title="CARLA lane-changing simulation recordings"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full text-left"
          >
            <Image
              src="/media/carla-lane-change.jpg"
              alt="Top-down view of a CARLA simulation: a dark car crosses the centre line to pass a red car stopped in its lane."
              fill
              sizes="(min-width: 1216px) 1152px, 100vw"
              className="object-cover"
            />
            <span className="btn absolute bottom-4 left-4 bg-white text-black sm:bottom-6 sm:left-6">
              <Play aria-hidden className="h-4 w-4 fill-current" />
              Play the recordings
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 flex flex-col gap-x-8 gap-y-1 text-base text-mute sm:flex-row sm:justify-between">
        <span className="max-w-measure">The trained policy moving out to pass a stopped car in CARLA. Playing loads the video from YouTube.</span>
        <a href={personalData.youtubePlaylistUrl} target="_blank" rel="noopener noreferrer" className="link shrink-0 self-start text-ink">
          All 48 on YouTube
        </a>
      </figcaption>
    </figure>
  );
};
