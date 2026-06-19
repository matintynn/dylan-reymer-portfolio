'use client';

import { useState, useEffect } from 'react';
import VideoPopup from '@/components/VideoPopup';
import { supabase } from '@/lib/supabase';

export default function Works() {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const FALLBACK_PROJECTS = [
    { id: 1, vimeo_id: '1198768700', title: 'Japan Tourism - Made to be remembered', display_order: 1 },
    { id: 2, vimeo_id: '1180928718', title: 'Vybe With You', display_order: 2 },
    { id: 3, vimeo_id: '1180929492', title: 'Times Six (Official Music Video)', display_order: 3 },
    { id: 4, vimeo_id: '1180928856', title: 'Muse', display_order: 4 },
    { id: 5, vimeo_id: '1180929447', title: 'Easy Breezy', display_order: 5 },
    { id: 6, vimeo_id: '1180922421', title: '', display_order: 6 },
    { id: 7, vimeo_id: '1139850540', title: '', display_order: 7 },
    { id: 8, vimeo_id: '1135147491', title: '', display_order: 8 },
    { id: 9, vimeo_id: '1135147876', title: '', display_order: 9 },
  ];

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setProjects(data && data.length > 0 ? data : FALLBACK_PROJECTS);
    } catch (error) {
      console.error('Error fetching projects, using fallback:', error);
      setProjects(FALLBACK_PROJECTS);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white">Loading projects...</p>
      </div>
    );
  }

  return (
    <>
      {/* Hero Video Section */}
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
        <div className="absolute inset-0 bg-black/10"></div>
      </section>

      {/* Projects Grid Section */}
      <section className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-0 py-30">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project) => (
            <div
              key={project.id}
              className="relative group cursor-pointer overflow-hidden aspect-video bg-black/50"
              onClick={() => setSelectedVideo(project)}
            >
              <iframe
                src={`https://player.vimeo.com/video/${project.vimeo_id}?autoplay=1&loop=1&muted=1&background=1&controls=0`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                allow="autoplay"
                title={project.title}
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <h3 className="text-white text-xl font-medium px-4 text-center">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedVideo && (
        <VideoPopup
          vimeoId={selectedVideo.vimeo_id}
          title={selectedVideo.title}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </>
  );
}