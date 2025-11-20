'use client';

import { useState } from 'react';
import VideoPopup from '@/components/VideoPopup';
import { supabase } from "@/lib/supabaseClient";

const projects = [
  { id: 1, vimeoId: '1137532375', title: 'CIBC SOCCER | HANDS' },
  { id: 2, vimeoId: '1135147491', title: 'RBC ION | CHA CHING' },
  { id: 3, vimeoId: '1137530377', title: 'MONCLER | CITY OF GENIUS' },
  { id: 4, vimeoId: '1137532186', title: 'MCDONALDS | BIG ARCH' },
  { id: 5, vimeoId: '1137532022', title: 'RBC | YOUR WAY ' },
  { id: 6, vimeoId: '1137530999', title: 'FIS | STAIRCASE ' },
  { id: 7, vimeoId: '1137530809', title: 'MCDOANLDS | MCSPICY ' },
  { id: 8, vimeoId: '1135147876', title: 'CROWN ROYAL | UNBOTTLE IT' },
  { id: 9, vimeoId: '1137530492', title: 'MITSUBISHI | OUTLANDER ' },
  { id: 10, vimeoId: '1137530430', title: 'MOLEON | FENCES' },
  { id: 11, vimeoId: '1135147749', title: 'MISS VICKIES | RISTORANTI' },
  { id: 12, vimeoId: '1137530198', title: 'UNILEVER | HAIR' },
  { id: 13, vimeoId: '1137530152', title: 'WINNERS | STOP WONDERING' },
  { id: 14, vimeoId: '1137530025', title: 'QUEST TRADE | QUOTES' },
  { id: 15, vimeoId: '1137530247', title: 'ROM | IMMORTAL CASE' },
  { id: 16, vimeoId: '1135147813', title: 'PCNA | FUEL OUR FURY ' },
  { id: 17, vimeoId: '1135147765', title: 'MISS VICKIES | RISTORANTI' },
];

export default function Works() {
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <>
      {/* Hero Video Section - Full Screen with Black Background */}
      <section className="w-full h-screen relative">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-10 left-0 w-full h-full object-cover"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Optional dark overlay */}
        <div className="absolute inset-0 bg-black/10"></div>
      </section>


      {/* Projects Grid Section */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-0 py-30">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative group cursor-pointer overflow-hidden rounded-lg aspect-video bg-black/50"
              onClick={() => setSelectedVideo(project)}
            >
              {/* Video */}
              <iframe
                src={`https://player.vimeo.com/video/${project.vimeoId}?autoplay=1&loop=1&muted=1&background=1&controls=0`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                allow="autoplay"
                title={project.title}
              />

              {/* Hover Overlay with Title */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <h3 className="text-white text-xl font-medium px-4 text-center">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Popup */}
      {selectedVideo && (
        <VideoPopup
          vimeoId={selectedVideo.vimeoId}
          title={selectedVideo.title}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </>
  );
}