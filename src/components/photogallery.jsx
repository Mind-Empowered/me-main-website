import { useState, useEffect } from "react";
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';
import { translations } from "../translations";
import { supabase } from "../services/supabase-client";
import Reveal from "./Reveal";

const GalleryImage = ({ src, alt }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f5efe2]">
      {!isLoaded && (
        <div className="absolute inset-0 bg-[#ede4d4] animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.05] ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
      />
      <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#461711]/80 text-[#fdfbf5] flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16zM11 8v6M8 11h6" />
        </svg>
      </span>
    </div>
  );
};

const Photogallery = ({ language }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [photos, setPhotos] = useState([]);
  const itemsPerPage = 8;
  const isMl = language === 'ml';
  const headingClass = isMl ? 'font-ml' : 'font-display';

  useEffect(() => {
    const fetchPhotos = async () => {
      const { data } = await supabase
        .schema("me_dataspace")
        .from("gallery")
        .select("itemID, storageURL, alt_text, title")
        .order("created_at", { ascending: false });

      setPhotos(data || []);
    };

    fetchPhotos();
  }, []);

  const totalPages = Math.max(1, Math.ceil(photos.length / itemsPerPage));
  const currentPhotos = photos.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  if (photos.length === 0) return null;

  return (
    <div id="photo-gallery-section" className="w-full">
      <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="max-w-2xl">
          <p className="me-eyebrow mb-3.5">
            {isMl ? 'നിമിഷങ്ങൾ' : 'Moments'}
          </p>
          <h2 className={`${headingClass} text-3xl sm:text-4xl font-bold text-[#461711] tracking-[-0.02em] leading-tight`}>
            {translations.gallery.title[language]}
          </h2>
          <p className={`${isMl ? 'font-ml' : ''} mt-2.5 text-base text-[#6f544b] leading-relaxed`}>
            {translations.gallery.subtitle[language]}
          </p>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => currentPage > 0 && setCurrentPage((p) => p - 1)}
              disabled={currentPage === 0}
              aria-label="Previous photos"
              className="w-10 h-10 rounded-xl border border-[#eadfce] bg-white text-[#461711] flex items-center justify-center hover:border-[#ff7612] hover:text-[#ff7612] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <span className="text-xs font-semibold text-[#6f544b] px-2 tabular-nums">
              {currentPage + 1} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => currentPage < totalPages - 1 && setCurrentPage((p) => p + 1)}
              disabled={currentPage >= totalPages - 1}
              aria-label="Next photos"
              className="w-10 h-10 rounded-xl border border-[#eadfce] bg-white text-[#461711] flex items-center justify-center hover:border-[#ff7612] hover:text-[#ff7612] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </Reveal>

      <PhotoProvider maskOpacity={0.92}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {currentPhotos.map((photo, index) => (
            <Reveal key={photo.itemID} delay={(index % 4) * 55}>
              <PhotoView src={photo.storageURL}>
                <button
                  type="button"
                  className="group me-card-interactive overflow-hidden w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7612]"
                >
                  <GalleryImage
                    src={photo.storageURL}
                    alt={photo.alt_text || photo.title || `Mind Empowered event photo ${index + 1}`}
                  />
                </button>
              </PhotoView>
            </Reveal>
          ))}
        </div>
      </PhotoProvider>
    </div>
  );
};

export default Photogallery;
