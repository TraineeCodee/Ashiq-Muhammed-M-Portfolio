import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Video, Play, Scissors, X, ArrowUpRight } from 'lucide-react';

const editingTools = [
  {
    name: 'Filmcraft',
    role: 'Narrative & Commercial Cuts',
    accent: 'var(--accent-primary)',
    accentRgb: 'var(--accent-primary-rgb)'
  },
  {
    name: 'CapCut',
    role: 'Short-Form Reels, Captions & Motion',
    accent: 'var(--accent-secondary)',
    accentRgb: 'var(--accent-secondary-rgb)'
  },
  {
    name: 'DaVinci Resolve',
    role: 'Color Grading, Audio & Finishing',
    accent: 'var(--accent-gold)',
    accentRgb: 'var(--accent-gold-rgb)'
  }
];

const videoEdits = [
  {
    id: 'uyvCVTFagNk',
    youtubeId: 'uyvCVTFagNk',
    watchUrl: 'https://www.youtube.com/watch?v=uyvCVTFagNk',
    title: 'GIFTED | Some Bonds Are Beyond Words',
    tool: 'Filmcraft · DaVinci Resolve',
    duration: '1:14',
    format: '16:9 Edit',
    description: 'Emotional narrative cut synced to music pacing, smooth dissolves, and balanced color tones.',
    deliverables: ['Story Pacing', 'Music Sync', 'Color Grade'],
    accent: 'var(--accent-primary)'
  },
  {
    id: 'JCXpVeXgvbg',
    youtubeId: 'JCXpVeXgvbg',
    watchUrl: 'https://www.youtube.com/watch?v=JCXpVeXgvbg',
    title: 'Fa Fa Sher of Arabia — Deadpool Edit',
    tool: 'CapCut · DaVinci Resolve',
    duration: '1:20',
    format: '16:9 Edit',
    description: 'High-energy character edit with beat-matched cuts, punchy transitions, and stylized audio timing.',
    deliverables: ['Beat Sync', 'Dynamic Cuts', 'SFX Timing'],
    accent: 'var(--accent-secondary)'
  },
  {
    id: 'i_CXwFnAjkQ',
    youtubeId: 'i_CXwFnAjkQ',
    watchUrl: 'https://www.youtube.com/watch?v=i_CXwFnAjkQ',
    title: 'ALL TIME ANBARUKKUN — Spider-Man Edit',
    tool: 'Filmcraft · CapCut',
    duration: '1:23',
    format: '16:9 Edit',
    description: 'Action-driven montage combining crisp scene transitions, velocity ramps, and cinematic framing.',
    deliverables: ['Velocity Ramps', 'Montage Flow', 'Sound Mix'],
    accent: 'var(--accent-primary)'
  },
  {
    id: 'yOLGkKNPdSk',
    youtubeId: 'yOLGkKNPdSk',
    watchUrl: 'https://www.youtube.com/watch?v=yOLGkKNPdSk',
    title: 'FURIOUS — Veera Wild Theme (4K Edit)',
    tool: 'DaVinci Resolve',
    duration: '1:19',
    format: '4K · 16:9',
    description: '4K showcase edit built around dramatic build-up, high-contrast color grading, and impactful bass hits.',
    deliverables: ['4K Export', 'Dramatic Grade', 'Audio Punch'],
    accent: 'var(--accent-secondary)'
  },
  {
    id: 'goliXsiaooQ',
    youtubeId: 'goliXsiaooQ',
    watchUrl: 'https://www.youtube.com/shorts/goliXsiaooQ',
    title: 'World Cup Chills — Football Edit',
    tool: 'CapCut',
    duration: 'Short',
    format: '9:16 Short',
    description: 'Vertical short-form sports edit optimized for retention with fast cuts and atmospheric sound design.',
    deliverables: ['Vertical 9:16', 'Hook Pacing', 'Sports SFX'],
    accent: 'var(--accent-primary)'
  },
  {
    id: 'xQ9DBGMGnFw',
    youtubeId: 'xQ9DBGMGnFw',
    watchUrl: 'https://www.youtube.com/shorts/xQ9DBGMGnFw',
    title: 'Ghost Call of Duty — Gaming Status',
    tool: 'CapCut · Filmcraft',
    duration: 'Short',
    format: '9:16 Short',
    description: 'Stylized gaming status edit featuring moody color contrast, sharp cuts, and synced audio drops.',
    deliverables: ['Gaming Edit', 'Color Contrast', 'Short-Form'],
    accent: 'var(--accent-secondary)'
  }
];

const VideoEdits = () => {
  const [activeEdit, setActiveEdit] = useState(null);

  return (
    <section
      id="video-edits"
      className="showcase-section"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 20
      }}
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '2.5rem', maxWidth: '780px' }}
      >
        <span
          style={{
            display: 'inline-block',
            fontSize: '0.8rem',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'var(--accent-primary)',
            fontWeight: 700,
            marginBottom: '0.75rem',
            fontFamily: 'Space Grotesk'
          }}
        >
          Client Service Offering · @lowendgamer3107
        </span>
        <h2 className="showcase-title">Video Edits Showcase</h2>
        <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginTop: '1rem', lineHeight: 1.6 }}>
          End-to-end video editing services for brands, creators, and studios using{' '}
          <strong style={{ color: 'var(--text-primary)' }}>Filmcraft</strong>,{' '}
          <strong style={{ color: 'var(--text-primary)' }}>CapCut</strong>, and{' '}
          <strong style={{ color: 'var(--text-primary)' }}>DaVinci Resolve</strong>.
        </p>

        <div style={{ marginTop: '1.25rem' }}>
          <a
            href="https://www.youtube.com/@lowendgamer3107"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.55rem 1.25rem',
              borderRadius: '999px',
              background: 'rgba(var(--accent-primary-rgb), 0.12)',
              border: '1px solid rgba(var(--accent-primary-rgb), 0.35)',
              color: 'var(--accent-primary)',
              fontSize: '0.88rem',
              fontWeight: 700,
              fontFamily: 'Space Grotesk'
            }}
          >
            <Video size={16} />
            Visit YouTube Channel (@lowendgamer3107)
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div
          style={{
            width: '60px',
            height: '3px',
            background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))',
            margin: '1.5rem auto 0'
          }}
        />
      </motion.div>

      {/* Editing Stack Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: '1rem',
          maxWidth: '1000px',
          width: '100%',
          marginBottom: '3rem'
        }}
      >
        {editingTools.map((tool) => (
          <div
            key={tool.name}
            className="glass"
            style={{
              padding: '0.85rem 1.4rem',
              borderRadius: '16px',
              border: `1px solid rgba(${tool.accentRgb}, 0.28)`,
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}
          >
            <Scissors size={18} color={tool.accent} />
            <div>
              <div style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '0.98rem', fontFamily: 'Space Grotesk' }}>
                {tool.name}
              </div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{tool.role}</div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Video Edit Cards Grid */}
      <div
        className="showcase-grid"
        style={{
          width: '100%',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))'
        }}
      >
        {videoEdits.map((edit, idx) => (
          <motion.div
            key={edit.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="glass"
            style={{
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.25rem',
              border: '1px solid var(--glass-border)'
            }}
          >
            <div>
              {/* 16:9 YouTube Thumbnail Preview Frame */}
              <button
                type="button"
                onClick={() => setActiveEdit(edit)}
                style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: '14px',
                  border: `1px solid ${edit.accent === 'var(--accent-primary)' ? 'rgba(var(--accent-primary-rgb), 0.32)' : 'rgba(var(--accent-secondary-rgb), 0.32)'}`,
                  background: '#070B14',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  marginBottom: '1.25rem',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                  padding: 0
                }}
                aria-label={`Play ${edit.title}`}
              >
                <img
                  src={`https://img.youtube.com/vi/${edit.youtubeId}/hqdefault.jpg`}
                  alt={edit.title}
                  loading="lazy"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'brightness(0.75) contrast(1.05)'
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(7, 11, 20, 0.78) 0%, rgba(7, 11, 20, 0.15) 60%, rgba(7, 11, 20, 0.45) 100%)'
                  }}
                />

                <div
                  style={{
                    position: 'absolute',
                    top: '0.65rem',
                    left: '0.75rem',
                    fontSize: '0.7rem',
                    fontFamily: 'Space Grotesk',
                    fontWeight: 700,
                    color: edit.accent,
                    background: 'rgba(7, 11, 20, 0.86)',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    border: '1px solid var(--glass-border)',
                    zIndex: 2
                  }}
                >
                  {edit.format}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    top: '0.65rem',
                    right: '0.75rem',
                    fontSize: '0.7rem',
                    fontFamily: 'Space Grotesk',
                    color: 'var(--text-primary)',
                    background: 'rgba(7, 11, 20, 0.86)',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    border: '1px solid var(--glass-border)',
                    zIndex: 2
                  }}
                >
                  {edit.duration}
                </div>

                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '50%',
                    background: 'rgba(7, 11, 20, 0.82)',
                    border: `2px solid ${edit.accent}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: edit.accent,
                    boxShadow: '0 0 20px rgba(2, 6, 23, 0.65)',
                    zIndex: 2
                  }}
                >
                  <Play size={22} />
                </div>
              </button>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '0.78rem',
                  color: edit.accent,
                  fontWeight: 700,
                  fontFamily: 'Space Grotesk',
                  marginBottom: '0.45rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px'
                }}
              >
                <Film size={14} />
                <span>{edit.tool}</span>
              </div>

              <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '0.6rem', lineHeight: 1.3 }}>
                {edit.title}
              </h3>

              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {edit.description}
              </p>
            </div>

            <div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.1rem' }}>
                {edit.deliverables.map((item) => (
                  <span
                    key={item}
                    style={{
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                      background: 'rgba(148, 163, 184, 0.08)',
                      border: '1px solid var(--glass-border)',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '999px'
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => setActiveEdit(edit)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    color: edit.accent,
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    fontFamily: 'Space Grotesk',
                    cursor: 'pointer'
                  }}
                >
                  Watch Clip <Play size={14} />
                </button>
                <a
                  href="#contact"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    color: 'var(--text-muted)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    fontFamily: 'Space Grotesk'
                  }}
                >
                  Book Edit <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* YouTube Player Modal */}
      <AnimatePresence>
        {activeEdit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEdit(null)}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(2, 6, 23, 0.85)',
              backdropFilter: 'blur(8px)',
              zIndex: 10001,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass no-hover-xp"
              style={{
                maxWidth: '760px',
                width: '100%',
                background: 'var(--surface-color)',
                border: '1px solid rgba(var(--accent-primary-rgb), 0.35)',
                padding: '1.75rem',
                position: 'relative'
              }}
            >
              <button
                type="button"
                onClick={() => setActiveEdit(null)}
                aria-label="Close video preview"
                style={{
                  position: 'absolute',
                  top: '1.25rem',
                  right: '1.25rem',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
              >
                <X size={20} />
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: activeEdit.accent, fontSize: '0.82rem', fontWeight: 700, fontFamily: 'Space Grotesk', marginBottom: '0.5rem' }}>
                <Video size={16} />
                <span>{activeEdit.tool} · {activeEdit.format}</span>
              </div>

              <h3 style={{ fontSize: '1.45rem', color: 'var(--text-primary)', marginBottom: '1rem', paddingRight: '2rem' }}>
                {activeEdit.title}
              </h3>

              <div
                style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: '12px',
                  overflow: 'hidden',
                  marginBottom: '1.25rem',
                  border: '1px solid var(--glass-border)',
                  background: '#000'
                }}
              >
                <iframe
                  src={`https://www.youtube.com/embed/${activeEdit.youtubeId}?autoplay=1`}
                  title={activeEdit.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  style={{ width: '100%', height: '100%', border: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <a
                  href={activeEdit.watchUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: 'var(--accent-secondary)',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                    fontFamily: 'Space Grotesk',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem'
                  }}
                >
                  Open on YouTube <ArrowUpRight size={15} />
                </a>

                <a
                  href="#contact"
                  onClick={() => setActiveEdit(null)}
                  style={{
                    padding: '0.65rem 1.35rem',
                    borderRadius: '999px',
                    background: 'var(--accent-primary)',
                    color: 'var(--bg-color)',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    fontFamily: 'Space Grotesk'
                  }}
                >
                  Request Video Edit
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default VideoEdits;
