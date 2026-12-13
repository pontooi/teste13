import React, { useState, useEffect } from 'react';
import { Play, X, ExternalLink, ListVideo, Youtube, ChevronDown, ChevronUp } from 'lucide-react';
import { Track, VideoResource } from '../types';

interface LessonVideoBoxProps {
  video: VideoResource;
  lessonId: string;
}

export const LessonVideoBox: React.FC<LessonVideoBoxProps> = ({ video, lessonId }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [lessonId]);

  const watchUrl = video.playlistId
    ? `https://www.youtube.com/watch?v=${video.videoId}&list=${video.playlistId}`
    : `https://www.youtube.com/watch?v=${video.videoId}`;

  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.videoId}?rel=0`;

  return (
    <div className="rounded-lg border border-slate-800 bg-[#0b1322] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 truncate">
            <Youtube className="h-3.5 w-3.5 text-[#ffbe82] shrink-0" />
            <span className="font-medium text-[#9FD6F2] truncate">{video.channel}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">Videoaula da atividade</span>
          </div>
          <p className="text-xs font-semibold text-white truncate mt-0.5" title={video.title}>
            {video.title}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
              isOpen
                ? 'bg-[#1a2942] text-[#9FD6F2] border border-[#6fb7db]/40'
                : 'bg-[#6fb7db] text-slate-950 hover:bg-[#82c7ea]'
            }`}
          >
            {isOpen ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Recolher vídeo</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 fill-slate-950" />
                <span>Assistir aula</span>
              </>
            )}
          </button>

          <a
            href={watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Abrir vídeo no YouTube"
            className="inline-flex items-center justify-center p-1.5 rounded-md border border-slate-700/80 bg-[#131d2e] text-slate-300 hover:text-white hover:border-slate-600 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-800 bg-black">
          <div className="relative w-full aspect-video">
            <iframe
              key={video.videoId}
              src={embedUrl}
              title={video.title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
          <div className="flex items-center justify-between px-3.5 py-2 bg-[#0b1322] border-t border-slate-800/80 text-[11px] text-slate-400">
            <span>Se o player não carregar, assista diretamente no YouTube.</span>
            <a
              href={watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9FD6F2] hover:underline font-medium inline-flex items-center gap-1 shrink-0 ml-2"
            >
              <span>Abrir no YouTube</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

interface TrackVideoBannerProps {
  track: Track;
  onEnterAcademia: () => void;
}

export const TrackVideoBanner: React.FC<TrackVideoBannerProps> = ({ track, onEnterAcademia }) => {
  const [showPlayer, setShowPlayer] = useState(false);
  const info = track.videoPlaylist;

  useEffect(() => {
    setShowPlayer(false);
  }, [track.id]);

  if (!info) return null;

  const playlistUrl = info.playlistId
    ? `https://www.youtube.com/playlist?list=${info.playlistId}`
    : `https://www.youtube.com/watch?v=${info.introVideoId}`;

  const embedUrl = info.playlistId
    ? `https://www.youtube-nocookie.com/embed/${info.introVideoId}?list=${info.playlistId}&rel=0`
    : `https://www.youtube-nocookie.com/embed/${info.introVideoId}?rel=0`;

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0f172a] overflow-hidden">
      <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <Youtube className="h-4 w-4 text-[#ffbe82]" />
            <span className="font-semibold text-[#9FD6F2]">{info.channel}</span>
            <span aria-hidden="true">·</span>
            <span>Trilha {track.name} em Vídeo (Português)</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">{info.title}</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{info.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowPlayer((prev) => !prev)}
            className="aero-btn-primary px-4 py-2 text-xs cursor-pointer"
          >
            {showPlayer ? (
              <>
                <ChevronUp className="h-3.5 w-3.5 mr-1.5" />
                <span>Ocultar Player</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 mr-1.5 fill-slate-950" />
                <span>Assistir Aula da Trilha</span>
              </>
            )}
          </button>

          <a
            href={playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="aero-btn-glass px-3.5 py-2 text-xs text-[#9FD6F2]"
          >
            <ListVideo className="h-3.5 w-3.5 mr-1.5 text-[#ffbe82]" />
            <span>{info.playlistId ? 'Playlist no YouTube' : 'Ver no YouTube'}</span>
            <ExternalLink className="h-3 w-3 ml-1.5" />
          </a>

          <button
            type="button"
            onClick={onEnterAcademia}
            className="aero-btn-glass px-3.5 py-2 text-xs text-slate-200 cursor-pointer"
          >
            <span>Praticar na Academia</span>
          </button>
        </div>
      </div>

      {showPlayer && (
        <div className="border-t border-slate-800 bg-black">
          <div className="max-w-4xl mx-auto">
            <div className="relative w-full aspect-video">
              <iframe
                key={`${track.id}-${info.introVideoId}`}
                src={embedUrl}
                title={info.title}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

interface TrackVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  track: Track;
}

export const TrackVideoModal: React.FC<TrackVideoModalProps> = ({ isOpen, onClose, track }) => {
  if (!isOpen || !track.videoPlaylist) return null;

  const info = track.videoPlaylist;
  const playlistUrl = info.playlistId
    ? `https://www.youtube.com/playlist?list=${info.playlistId}`
    : `https://www.youtube.com/watch?v=${info.introVideoId}`;

  const embedUrl = info.playlistId
    ? `https://www.youtube-nocookie.com/embed/${info.introVideoId}?list=${info.playlistId}&rel=0`
    : `https://www.youtube-nocookie.com/embed/${info.introVideoId}?rel=0`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Playlist em vídeo de ${track.name}`}
    >
      <div className="w-full max-w-3xl rounded-xl border border-slate-800 bg-[#0f172a] shadow-2xl overflow-hidden">
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0e1626] px-5 py-4">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Youtube className="h-4 w-4 text-[#ffbe82] shrink-0" />
              <span className="font-medium text-[#9FD6F2] truncate">{info.channel}</span>
              <span aria-hidden="true">·</span>
              <span>Trilha {track.name}</span>
            </div>
            <h2 className="text-base font-bold text-white tracking-tight">{info.title}</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de vídeo"
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="bg-black">
          <div className="relative w-full aspect-video">
            <iframe
              key={`${track.id}-modal`}
              src={embedUrl}
              title={info.title}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#0e1626] border-t border-slate-800">
          <p className="text-xs text-slate-300 max-w-lg">{info.description}</p>
          <a
            href={playlistUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="aero-btn-primary px-3.5 py-2 text-xs shrink-0"
          >
            <ListVideo className="h-3.5 w-3.5 mr-1.5" />
            <span>{info.playlistId ? 'Abrir Playlist Completa' : 'Abrir no YouTube'}</span>
            <ExternalLink className="h-3 w-3 ml-1.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
