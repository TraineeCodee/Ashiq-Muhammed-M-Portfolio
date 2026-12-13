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

// Add your YouTube embed URLs, Google Drive preview URLs, or local /videos/*.mp4 paths to videoUrl
const videoEdits = [
  {
    id: 'commercial-brand-reel',
    title: 'Brand & Product Promo Reel',
    tool: 'Filmcraft · CapCut',
    duration: '0:45',
    format: '9:16 / 16:9',
    description: 'High-retention promotional cuts with beat-synced transitions, kinetic captions, and clean brand typography for launches and ads.',
    deliverables: ['Pacing & Hook Structure', 'Dynamic Subtitles', 'Sound Design'],
    accent: 'var(--accent-primary)',
    videoUrl: ''
  },
  {
    id: 'cinematic-color-grade',
    title: 'Cinematic Color & Storytelling Edit',
    tool: 'DaVinci Resolve',
    duration: '2:30',
    format: '4K · 16:9',
    description: 'Color-graded narrative and documentary-style edits featuring balanced skin tones, filmic LUT workflows, and mastered audio.',
    deliverables: ['Node-Based Color Grade', 'Audio Mixing', 'Multi-Cam Sync'],
    accent: 'var(--accent-secondary)',
    videoUrl: ''
  },
  {
    id: 'gaming-creator-montage',
    title: 'Gaming & Creator Highlight Edit',
    tool: 'CapCut · DaVinci Resolve',
    duration: '1:15',
    format: '1080p · 60fps',
    description: 'Fast-paced gameplay trailers, Unity showcase reels, and YouTube creator highlights built with speed ramps and SFX layering.',
    deliverables: ['Speed Ramps & VFX', 'SFX Layering', 'Thumbnail Frames'],
    accent: 'var(--accent-primary)',
    videoUrl: ''
  },
  {
    id: 'social-short-form-pack',
    title: 'Short-Form Social Media Pack',
    tool: 'CapCut · Filmcraft',
    duration: '0:30',
    format: 'Reels / Shorts',
    description: 'Scroll-stopping vertical edits tailored for Instagram Reels, YouTube Shorts, and LinkedIn video posts with crisp visual hierarchy.',
    deliverables: ['Retention Hooks', 'Animated Callouts', 'Platform Export'],
    accent: 'var(--accent-secondary)',
    videoUrl: ''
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
        style={{ textAlign: 'center', marginBottom: '2.5rem', maxWidth: '760px' }}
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
          Client Service Offering
        </span>
        <h2 className="showcase-title">Video Edits Showcase</h2>
        <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginTop: '1rem', lineHeight: 1.6 }}>
          End-to-end video editing services for brands, creators, and studios using{' '}
          <strong style={{ color: 'var(--text-primary)' }}>Filmcraft</strong>,{' '}
          <strong style={{ color: 'var(--text-primary)' }}>CapCut</strong>, and{' '}
          <strong style={{ color: 'var(--text-primary)' }}>DaVinci Resolve</strong>.
        </p>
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
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'
        }}
      >
        {videoEdits.map((edit, idx) => (
          <motion.div
            key={edit.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: idx * 0.1 }}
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
              {/* 16:9 Preview Frame */}
              <button
                type="button"
                onClick={() => setActiveEdit(edit)}
                style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                  borderRadius: '14px',
                  border: `1px solid ${edit.accent === 'var(--accent-primary)' ? 'rgba(var(--accent-primary-rgb), 0.32)' : 'rgba(var(--accent-secondary-rgb), 0.32)'}`,
                  background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(7, 11, 20, 0.96))',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  position: 'relative',
                  overflow: 'hidden',
                  marginBottom: '1.25rem',
                  color: 'var(--text-primary)',
                  cursor: 'pointer'
                }}
                aria-label={`Preview ${edit.title}`}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: '0.65rem',
                    left: '0.75rem',
                    fontSize: '0.7rem',
                    fontFamily: 'Space Grotesk',
                    fontWeight: 700,
                    color: edit.accent,
                    background: 'rgba(7, 11, 20, 0.8)',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    border: '1px solid var(--glass-border)'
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
                    color: 'var(--text-secondary)',
                    background: 'rgba(7, 11, 20, 0.8)',
                    padding: '0.2rem 0.55rem',
                    borderRadius: '999px',
                    border: '1px solid var(--glass-border)'
                  }}
                >
                  {edit.duration}
                </div>

                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    background: 'rgba(var(--accent-primary-rgb), 0.14)',
                    border: `1px solid ${edit.accent}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: edit.accent
                  }}
                >
                  <Play size={20} />
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontFamily: 'Space Grotesk' }}>
                  {edit.videoUrl ? 'Play Edit Sample' : 'View Edit Breakdown'}
                </span>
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

              <h3 style={{ fontSize: '1.35rem', color: 'var(--text-primary)', marginBottom: '0.6rem' }}>
                {edit.title}
              </h3>

              <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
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

              <a
                href="#contact"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: edit.accent,
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  fontFamily: 'Space Grotesk'
                }}
              >
                Book Similar Edit <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Preview / Breakdown Modal */}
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
              background: 'rgba(2, 6, 23, 0.82)',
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
                maxWidth: '640px',
                width: '100%',
                background: 'var(--surface-color)',
                border: '1px solid rgba(var(--accent-primary-rgb), 0.35)',
                padding: '2rem',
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

              <h3 style={{ fontSize: '1.6rem', color: 'var(--text-primary)', marginBottom: '0.85rem' }}>
                {activeEdit.title}
              </h3>

              {activeEdit.videoUrl ? (
                <div style={{ width: '100%', aspectRatio: '16 / 9', borderRadius: '12px', overflow: 'hidden', marginBottom: '1.25rem', border: '1px solid var(--glass-border)' }}>
                  <video src={activeEdit.videoUrl} controls style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ) : (
                <div
                  style={{
                    width: '100%',
                    padding: '2rem 1.5rem',
                    borderRadius: '12px',
                    background: 'var(--surface-elevated)',
                    border: '1px solid var(--glass-border)',
                    marginBottom: '1.25rem',
                    textAlign: 'center'
                  }}
                >
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                    {activeEdit.description}
                  </p>
                  <p style={{ color: 'var(--accent-primary)', fontSize: '0.85rem', marginTop: '0.85rem', fontFamily: 'Space Grotesk' }}>
                    Want to see full client reels or start a custom edit? Reach out via the Contact Terminal below.
                  </p>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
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
