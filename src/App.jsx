import { useState, useRef, useCallback, useEffect } from "react";

// ============================================================
// 🎨 GLOBAL STYLES — Light, airy, editorial aesthetic
// Soft sage + warm cream + terracotta accents
// ============================================================
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:         #f7f4ef;
      --surface:    #ffffff;
      --card:       #fffdf9;
      --border:     #e8e0d5;
      --border2:    #d4c9b8;
      --accent:     #c17f52;
      --accent2:    #a86240;
      --accent-bg:  #fdf0e8;
      --sage:       #7a9e7e;
      --sage-bg:    #eef4ee;
      --text:       #2c2418;
      --text2:      #5a4e42;
      --muted:      #9e8e80;
      --danger:     #c0392b;
      --radius:     16px;
      --radius-sm:  10px;
      --shadow-sm:  0 2px 12px rgba(44,36,24,0.06);
      --shadow:     0 8px 32px rgba(44,36,24,0.10);
      --shadow-lg:  0 20px 60px rgba(44,36,24,0.14);
    }

    html { scroll-behavior: smooth; }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: 'Outfit', sans-serif;
      min-height: 100vh;
    }

    /* ── NAV ── */
    .nav {
      position: sticky; top: 0; z-index: 100;
      background: rgba(247,244,239,0.88);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 2rem; height: 68px;
    }
    .nav-logo {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.6rem; font-weight: 700;
      color: var(--accent);
      letter-spacing: -0.5px;
      display: flex; align-items: center; gap: 8px;
    }
    .nav-logo svg { width: 22px; height: 22px; }
    .nav-tabs { display: flex; gap: 6px; }
    .nav-tab {
      padding: 8px 20px; border-radius: 50px; font-size: 0.875rem;
      font-weight: 500; cursor: pointer; border: 1.5px solid transparent;
      transition: all 0.2s ease;
      background: transparent; color: var(--muted);
      font-family: 'Outfit', sans-serif;
    }
    .nav-tab:hover { color: var(--text); background: var(--surface); border-color: var(--border); }
    .nav-tab.active {
      background: var(--accent); color: #fff;
      border-color: var(--accent); font-weight: 600;
      box-shadow: 0 4px 14px rgba(193,127,82,0.35);
    }
    .nav-count {
      background: var(--surface); border: 1px solid var(--border);
      padding: 5px 14px; border-radius: 50px;
      font-size: 0.78rem; color: var(--muted); font-weight: 500;
    }

    /* ── PAGE ── */
    .page { min-height: calc(100vh - 68px); padding: 3rem 2rem; max-width: 1160px; margin: 0 auto; }

    /* ── UPLOAD PAGE ── */
    .upload-hero {
      text-align: center; margin-bottom: 2.5rem;
    }
    .upload-hero h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2.2rem, 5vw, 3.5rem);
      font-weight: 700; line-height: 1.1;
      color: var(--text); margin-bottom: 0.6rem;
    }
    .upload-hero h1 em { color: var(--accent); font-style: italic; }
    .upload-hero p { color: var(--muted); font-size: 1rem; font-weight: 400; }

    .upload-card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 2.5rem;
      max-width: 620px; margin: 0 auto;
      box-shadow: var(--shadow);
    }

    /* Drop zone */
    .dropzone {
      border: 2px dashed var(--border2);
      border-radius: var(--radius-sm);
      padding: 3.5rem 1rem;
      text-align: center;
      cursor: pointer;
      transition: all 0.25s ease;
      position: relative;
      margin-bottom: 1.75rem;
      background: var(--bg);
    }
    .dropzone:hover, .dropzone.drag-over {
      border-color: var(--accent);
      background: var(--accent-bg);
    }
    .dropzone input[type="file"] {
      position: absolute; inset: 0; opacity: 0; cursor: pointer; width: 100%; height: 100%;
    }
    .dropzone-icon {
      width: 56px; height: 56px; border-radius: 50%;
      background: var(--accent-bg); border: 1.5px solid var(--border2);
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 1rem; font-size: 1.5rem;
      transition: all 0.25s ease;
    }
    .dropzone:hover .dropzone-icon, .dropzone.drag-over .dropzone-icon {
      background: var(--accent); border-color: var(--accent); transform: scale(1.05);
    }
    .dropzone-text { color: var(--muted); font-size: 0.9rem; line-height: 1.7; }
    .dropzone-text strong { color: var(--accent); font-weight: 600; }
    .dropzone-sub { font-size: 0.78rem; color: var(--border2); margin-top: 0.4rem; display: block; }

    .preview-wrap { position: relative; margin-bottom: 1.5rem; border-radius: var(--radius-sm); overflow: hidden; }
    .preview-img {
      width: 100%; max-height: 260px; object-fit: cover;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border);
      display: block;
    }
    .preview-badge {
      position: absolute; top: 10px; right: 10px;
      background: rgba(255,255,255,0.9); border: 1px solid var(--border);
      padding: 4px 10px; border-radius: 50px;
      font-size: 0.75rem; font-weight: 600; color: var(--sage);
      backdrop-filter: blur(8px);
    }

    /* Form fields */
    .field { margin-bottom: 1.25rem; }
    .field label {
      display: block; font-size: 0.78rem; font-weight: 600;
      letter-spacing: 0.07em; text-transform: uppercase;
      color: var(--muted); margin-bottom: 0.5rem;
    }
    .field input, .field textarea {
      width: 100%; background: var(--bg);
      border: 1.5px solid var(--border); border-radius: var(--radius-sm);
      padding: 0.8rem 1rem; color: var(--text);
      font-family: 'Outfit', sans-serif; font-size: 0.95rem;
      outline: none; transition: all 0.2s;
      resize: vertical;
    }
    .field input::placeholder, .field textarea::placeholder { color: var(--muted); opacity: 0.6; }
    .field input:focus, .field textarea:focus {
      border-color: var(--accent);
      background: var(--surface);
      box-shadow: 0 0 0 4px rgba(193,127,82,0.10);
    }
    .field textarea { min-height: 100px; }

    /* Cloudinary info banner */
    .cloudinary-badge {
      display: flex; align-items: center; gap: 10px;
      background: var(--sage-bg); border: 1px solid #b8d4ba;
      border-radius: var(--radius-sm); padding: 0.85rem 1rem;
      margin-bottom: 1.5rem; font-size: 0.83rem; color: var(--sage);
      font-weight: 500;
    }
    .cloudinary-badge svg { flex-shrink: 0; }

    /* Buttons */
    .btn {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 0.8rem 1.6rem; border-radius: var(--radius-sm);
      font-weight: 600; font-size: 0.95rem;
      cursor: pointer; border: none; transition: all 0.2s ease;
      font-family: 'Outfit', sans-serif;
    }
    .btn-primary {
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      color: #fff; width: 100%; justify-content: center;
      box-shadow: 0 4px 16px rgba(193,127,82,0.30);
    }
    .btn-primary:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(193,127,82,0.40); }
    .btn-primary:disabled { opacity: 0.45; cursor: not-allowed; transform: none; box-shadow: none; }
    .btn-ghost {
      background: var(--surface); color: var(--text2);
      border: 1.5px solid var(--border);
    }
    .btn-ghost:hover { border-color: var(--accent); color: var(--accent); }
    .btn-danger {
      background: transparent; color: var(--danger);
      border: 1.5px solid #f0d0ce;
      font-size: 0.85rem; padding: 0.6rem 1rem;
    }
    .btn-danger:hover { background: #fdf0ef; border-color: var(--danger); }

    /* Progress */
    .progress-bar-wrap {
      height: 6px; background: var(--border); border-radius: 99px;
      overflow: hidden; margin-bottom: 1.25rem;
    }
    .progress-bar {
      height: 100%;
      background: linear-gradient(90deg, var(--accent), var(--accent2));
      border-radius: 99px;
      transition: width 0.12s linear;
    }
    .progress-label {
      font-size: 0.8rem; color: var(--muted); text-align: center;
      margin-bottom: 0.75rem; font-weight: 500;
    }

    /* Toast */
    .toast {
      position: fixed; bottom: 2rem; right: 2rem; z-index: 999;
      background: var(--surface); border: 1.5px solid var(--border2);
      border-radius: var(--radius-sm); padding: 1rem 1.5rem;
      display: flex; align-items: center; gap: 12px;
      box-shadow: var(--shadow-lg);
      animation: slideUp 0.3s cubic-bezier(0.34,1.56,0.64,1);
      max-width: 340px; font-size: 0.9rem; font-weight: 500;
    }
    .toast.success { border-color: #a8d5aa; }
    .toast.error { border-color: #f0c0be; }
    .toast-icon { font-size: 1.2rem; }
    .toast-close {
      margin-left: auto; background: none; border: none;
      cursor: pointer; color: var(--muted); font-size: 1rem; padding: 2px;
    }
    @keyframes slideUp {
      from { transform: translateY(24px); opacity: 0; }
      to   { transform: translateY(0);    opacity: 1; }
    }

    /* ── GALLERY PAGE ── */
    .gallery-header {
      display: flex; align-items: flex-end; justify-content: space-between;
      margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem;
    }
    .gallery-header-left h1 {
      font-family: 'Cormorant Garamond', serif;
      font-size: clamp(2rem, 4vw, 2.8rem); font-weight: 700; line-height: 1.1;
    }
    .gallery-header-left p { color: var(--muted); font-size: 0.9rem; margin-top: 0.3rem; }

    .sort-select {
      background: var(--surface); border: 1.5px solid var(--border);
      border-radius: var(--radius-sm); padding: 0.6rem 1rem;
      font-family: 'Outfit', sans-serif; font-size: 0.85rem;
      color: var(--text2); outline: none; cursor: pointer;
    }
    .sort-select:focus { border-color: var(--accent); }

    .empty-state {
      text-align: center; padding: 6rem 1rem;
    }
    .empty-icon-wrap {
      width: 100px; height: 100px; border-radius: 50%;
      background: var(--accent-bg); border: 2px dashed var(--border2);
      display: flex; align-items: center; justify-content: center;
      font-size: 2.5rem; margin: 0 auto 1.5rem;
    }
    .empty-state h2 { font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; font-weight: 600; margin-bottom: 0.5rem; }
    .empty-state p { color: var(--muted); margin-bottom: 2rem; }

    .gallery-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }
    .gallery-card {
      background: var(--card); border: 1px solid var(--border);
      border-radius: var(--radius); overflow: hidden;
      cursor: pointer; transition: all 0.3s ease;
      box-shadow: var(--shadow-sm);
    }
    .gallery-card:hover {
      transform: translateY(-5px);
      border-color: var(--accent);
      box-shadow: var(--shadow-lg);
    }
    .gallery-card-img-wrapper { overflow: hidden; position: relative; aspect-ratio: 4/3; }
    .gallery-card-img {
      width: 100%; height: 100%; object-fit: cover;
      display: block; transition: transform 0.5s ease;
    }
    .gallery-card:hover .gallery-card-img { transform: scale(1.06); }
    .gallery-card-overlay {
      position: absolute; inset: 0;
      background: linear-gradient(to top, rgba(44,36,24,0.55), transparent 55%);
      opacity: 0; transition: opacity 0.3s;
      display: flex; align-items: flex-end; padding: 1rem;
    }
    .gallery-card:hover .gallery-card-overlay { opacity: 1; }
    .gallery-card-overlay-text { font-size: 0.8rem; color: #fff; font-weight: 500; letter-spacing: 0.04em; }
    .gallery-card-body { padding: 1.1rem 1.25rem; }
    .gallery-card-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.1rem; font-weight: 600;
      margin-bottom: 0.3rem;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
      color: var(--text);
    }
    .gallery-card-desc {
      font-size: 0.82rem; color: var(--muted); line-height: 1.5;
      display: -webkit-box; -webkit-line-clamp: 2;
      -webkit-box-orient: vertical; overflow: hidden;
      margin-bottom: 0.75rem;
    }
    .gallery-card-footer {
      display: flex; align-items: center; justify-content: space-between;
      border-top: 1px solid var(--border); padding-top: 0.75rem;
      margin-top: 0.25rem;
    }
    .gallery-card-date { font-size: 0.73rem; color: var(--muted); font-weight: 400; }
    .gallery-card-size {
      font-size: 0.73rem; color: var(--border2); font-weight: 500;
      background: var(--bg); padding: 2px 8px; border-radius: 50px;
      border: 1px solid var(--border);
    }

    /* ── DETAIL PAGE ── */
    .detail-back { margin-bottom: 2rem; }
    .detail-layout {
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 2.5rem;
      align-items: start;
    }
    .detail-img-wrap {
      border-radius: var(--radius); overflow: hidden;
      border: 1px solid var(--border);
      background: var(--surface);
      box-shadow: var(--shadow);
    }
    .detail-img { width: 100%; display: block; max-height: 72vh; object-fit: contain; }
    .detail-info {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: var(--radius); padding: 2rem;
      position: sticky; top: 84px;
      box-shadow: var(--shadow-sm);
    }
    .detail-tag {
      display: inline-flex; align-items: center; gap: 6px;
      background: var(--accent-bg); color: var(--accent);
      font-size: 0.73rem; font-weight: 600;
      letter-spacing: 0.08em; text-transform: uppercase;
      padding: 5px 12px; border-radius: 50px;
      margin-bottom: 1rem; border: 1px solid rgba(193,127,82,0.2);
    }
    .detail-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.9rem; font-weight: 700;
      line-height: 1.2; margin-bottom: 0.5rem; color: var(--text);
    }
    .detail-divider { height: 1px; background: var(--border); margin: 1.25rem 0; }
    .detail-meta {
      display: flex; align-items: center; gap: 8px;
      font-size: 0.83rem; color: var(--muted); margin-bottom: 0.5rem;
    }
    .detail-meta svg { color: var(--accent); flex-shrink: 0; }
    .detail-desc { font-size: 0.95rem; color: var(--text2); line-height: 1.75; }
    .detail-cloudinary-link {
      display: flex; align-items: center; gap: 6px;
      margin-top: 1.5rem; font-size: 0.82rem; color: var(--sage);
      text-decoration: none; font-weight: 500;
      padding: 0.6rem 1rem; background: var(--sage-bg);
      border: 1px solid #b8d4ba; border-radius: var(--radius-sm);
      transition: all 0.2s;
    }
    .detail-cloudinary-link:hover { background: #ddeedd; }

    /* ── CLOUDINARY SETUP PROMPT ── */
    .setup-banner {
      background: linear-gradient(135deg, #fdf5ee, #fef9f3);
      border: 1.5px solid #e8c9a8;
      border-radius: var(--radius); padding: 2rem;
      max-width: 620px; margin: 0 auto 2rem;
      text-align: center;
    }
    .setup-banner h3 {
      font-family: 'Cormorant Garamond', serif;
      font-size: 1.4rem; font-weight: 600; margin-bottom: 0.5rem;
    }
    .setup-banner p { font-size: 0.88rem; color: var(--muted); line-height: 1.6; }
    .setup-banner code {
      background: rgba(193,127,82,0.1); color: var(--accent2);
      padding: 2px 7px; border-radius: 5px; font-size: 0.85rem;
    }

    /* ── RESPONSIVE ── */
    @media (max-width: 900px) {
      .detail-layout { grid-template-columns: 1fr; }
      .detail-info { position: static; }
    }
    @media (max-width: 640px) {
      .nav { padding: 0 1rem; }
      .nav-logo { font-size: 1.3rem; }
      .nav-count { display: none; }
      .page { padding: 2rem 1rem; }
      .upload-card { padding: 1.5rem; }
      .gallery-grid { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem; }
      .toast { left: 1rem; right: 1rem; bottom: 1rem; }
    }
    @media (max-width: 400px) {
      .nav-tabs { gap: 2px; }
      .nav-tab { padding: 7px 12px; font-size: 0.82rem; }
    }
  `}</style>
);

// ============================================================
// ☁️ CLOUDINARY CONFIG
// Replace these with your actual Cloudinary credentials!
// See the setup instructions below the code.
// ============================================================
const CLOUDINARY_CLOUD_NAME = "ddxxp2z4e";   // e.g. "dxyz123abc"
const CLOUDINARY_UPLOAD_PRESET = "photo_app_unsigned"; // e.g. "photo_app_unsigned"

const uploadToCloudinary = async (file, onProgress) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  formData.append("folder", "photo-gallery");

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status === 200) resolve(JSON.parse(xhr.responseText));
      else reject(new Error("Upload failed"));
    };
    xhr.onerror = () => reject(new Error("Network error"));
    xhr.send(formData);
  });
};

const isCloudinaryConfigured = () =>
  CLOUDINARY_CLOUD_NAME !== "YOUR_CLOUD_NAME" &&
  CLOUDINARY_UPLOAD_PRESET !== "YOUR_UPLOAD_PRESET";

// ============================================================
// 🧭 NAVBAR
// ============================================================
const Navbar = ({ page, setPage, photoCount }) => (
  <nav className="nav">
    <div className="nav-logo">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
      Lumière
    </div>
    <div className="nav-tabs">
      <button className={`nav-tab ${page === "upload" ? "active" : ""}`} onClick={() => setPage("upload")}>
        + Upload
      </button>
      <button className={`nav-tab ${page === "gallery" ? "active" : ""}`} onClick={() => setPage("gallery")}>
        Gallery
      </button>
    </div>
    <div className="nav-count">{photoCount} photo{photoCount !== 1 ? "s" : ""}</div>
  </nav>
);

// ============================================================
// 🔔 TOAST NOTIFICATION
// ============================================================
const Toast = ({ message, type = "success", onClose }) => {
  useEffect(() => {
    const t = setTimeout(onClose, 3500);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className={`toast ${type}`} role="alert">
      <span className="toast-icon">{type === "success" ? "✓" : "✕"}</span>
      <span>{message}</span>
      <button className="toast-close" onClick={onClose}>×</button>
    </div>
  );
};

// ============================================================
// 📤 UPLOAD PAGE
// ============================================================
const UploadPage = ({ onUpload }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleFile = useCallback((selectedFile) => {
    if (!selectedFile) return;
    if (!selectedFile.type.startsWith("image/")) {
      setError("Please select a valid image file (JPG, PNG, GIF, WebP).");
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("Image must be smaller than 10 MB.");
      return;
    }
    setError(null);
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(selectedFile);
  }, []);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  const handleSubmit = async () => {
    if (!file || !title.trim()) return;
    setUploading(true);
    setProgress(0);
    setError(null);

    try {
      let src = preview;
      let publicId = null;
      let cloudinaryUrl = null;

      if (isCloudinaryConfigured()) {
        // Real Cloudinary upload
        const result = await uploadToCloudinary(file, setProgress);
        src = result.secure_url;
        publicId = result.public_id;
        cloudinaryUrl = result.secure_url;
      } else {
        // Demo mode — simulate upload progress
        for (let i = 0; i <= 100; i += 5) {
          await new Promise((r) => setTimeout(r, 40));
          setProgress(i);
        }
      }

      const newPhoto = {
        id: Date.now(),
        title: title.trim(),
        description: description.trim(),
        src,
        publicId,
        cloudinaryUrl,
        date: new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" }),
        size: `${(file.size / 1024).toFixed(1)} KB`,
      };

      onUpload(newPhoto);
      setTitle(""); setDescription(""); setFile(null); setPreview(null); setProgress(0);
    } catch (err) {
      setError("Upload failed. Check your Cloudinary credentials and try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="page">
      <div className="upload-hero">
        <h1>Share Your <em>Moment</em></h1>
        <p>Upload a photo, give it a title, and build your gallery.</p>
      </div>

      {!isCloudinaryConfigured() && (
        <div className="setup-banner">
          <h3>⚙️ Cloudinary Not Configured</h3>
          <p>
            You're in <strong>demo mode</strong> — photos are stored locally in memory only.<br />
            To enable real cloud storage, open <code>App.jsx</code> and replace<br />
            <code>YOUR_CLOUD_NAME</code> and <code>YOUR_UPLOAD_PRESET</code> with your Cloudinary credentials.<br />
            See the setup guide below for step-by-step instructions.
          </p>
        </div>
      )}

      <div className="upload-card">
        {isCloudinaryConfigured() && (
          <div className="cloudinary-badge">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.55 3.42 2 2 0 0 1 3.52 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
            Cloud storage via Cloudinary — photos saved permanently ✓
          </div>
        )}

        {preview ? (
          <div className="preview-wrap">
            <img src={preview} alt="Preview" className="preview-img" />
            <span className="preview-badge">✓ Ready</span>
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.75rem" }}>
              <button className="btn btn-ghost" style={{ flex: 1 }}
                onClick={() => { setFile(null); setPreview(null); }}>
                ↩ Change Photo
              </button>
            </div>
          </div>
        ) : (
          <div
            className={`dropzone ${dragOver ? "drag-over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleFile(e.target.files[0])}
            />
            <div className="dropzone-icon">📷</div>
            <div className="dropzone-text">
              Drag & drop your photo here, or <strong>browse files</strong>
              <span className="dropzone-sub">JPG, PNG, GIF, WebP · Max 10 MB</span>
            </div>
          </div>
        )}

        {error && (
          <div style={{ background: "#fdf0ef", border: "1px solid #f0c0be", borderRadius: "8px",
            padding: "0.75rem 1rem", marginBottom: "1.25rem", fontSize: "0.85rem", color: "#c0392b" }}>
            ⚠ {error}
          </div>
        )}

        <div className="field">
          <label>Photo Title *</label>
          <input
            type="text"
            placeholder="e.g. Golden hour at Marina Beach"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={80}
          />
        </div>

        <div className="field">
          <label>Description <span style={{ textTransform: "none", fontWeight: 400, letterSpacing: 0 }}>(optional)</span></label>
          <textarea
            placeholder="Tell the story behind this photo..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
          />
        </div>

        {uploading && (
          <>
            <div className="progress-label">
              {isCloudinaryConfigured() ? `Uploading to Cloudinary… ${progress}%` : `Processing… ${progress}%`}
            </div>
            <div className="progress-bar-wrap">
              <div className="progress-bar" style={{ width: `${progress}%` }} />
            </div>
          </>
        )}

        <button
          className="btn btn-primary"
          onClick={handleSubmit}
          disabled={!file || !title.trim() || uploading}
        >
          {uploading ? `Uploading… ${progress}%` : "↑ Upload Photo"}
        </button>
      </div>
    </div>
  );
};

// ============================================================
// 🖼️ GALLERY PAGE
// ============================================================
const GalleryPage = ({ photos, onSelect, onGoUpload }) => {
  const [sortOrder, setSortOrder] = useState("newest");

  const sorted = [...photos].sort((a, b) =>
    sortOrder === "newest" ? b.id - a.id : a.id - b.id
  );

  return (
    <div className="page">
      <div className="gallery-header">
        <div className="gallery-header-left">
          <h1>Your Gallery</h1>
          <p>{photos.length} photo{photos.length !== 1 ? "s" : ""} collected</p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
          {photos.length > 1 && (
            <select className="sort-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          )}
          <button className="btn btn-ghost" onClick={onGoUpload}>+ Upload New</button>
        </div>
      </div>

      {photos.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon-wrap">📭</div>
          <h2>No photos yet</h2>
          <p>Upload your first photo to start building your gallery!</p>
          <button className="btn btn-primary" style={{ display: "inline-flex", width: "auto" }} onClick={onGoUpload}>
            + Upload a Photo
          </button>
        </div>
      ) : (
        <div className="gallery-grid">
          {sorted.map((photo) => (
            <div key={photo.id} className="gallery-card" onClick={() => onSelect(photo)}>
              <div className="gallery-card-img-wrapper">
                <img src={photo.src} alt={photo.title} className="gallery-card-img" loading="lazy" />
                <div className="gallery-card-overlay">
                  <span className="gallery-card-overlay-text">👁 View Details</span>
                </div>
              </div>
              <div className="gallery-card-body">
                <div className="gallery-card-title">{photo.title}</div>
                {photo.description && <div className="gallery-card-desc">{photo.description}</div>}
                <div className="gallery-card-footer">
                  <span className="gallery-card-date">{photo.date}</span>
                  <span className="gallery-card-size">{photo.size}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================
// 🔍 DETAIL PAGE
// ============================================================
const DetailPage = ({ photo, onBack }) => (
  <div className="page">
    <div className="detail-back">
      <button className="btn btn-ghost" onClick={onBack}>← Back to Gallery</button>
    </div>

    <div className="detail-layout">
      <div className="detail-img-wrap">
        <img src={photo.src} alt={photo.title} className="detail-img" />
      </div>

      <div className="detail-info">
        <div className="detail-tag">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
          Photo
        </div>
        <h1 className="detail-title">{photo.title}</h1>

        <div className="detail-divider" />

        <p className="detail-desc">
          {photo.description || <em style={{ color: "var(--muted)" }}>No description provided.</em>}
        </p>

        <div className="detail-divider" />

        <div className="detail-meta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          Uploaded: {photo.date}
        </div>
        <div className="detail-meta">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          File size: {photo.size}
        </div>

        {photo.cloudinaryUrl && (
          <a
            href={photo.cloudinaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="detail-cloudinary-link"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
            View on Cloudinary
          </a>
        )}
      </div>
    </div>
  </div>
);

// ============================================================
// 🏠 APP ROOT
// ============================================================
export default function App() {
  const [page, setPage] = useState("upload");
  const [photos, setPhotos] = useState([]);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => setToast({ message, type });

  const handleUpload = (newPhoto) => {
    setPhotos((prev) => [newPhoto, ...prev]);
    showToast(
      isCloudinaryConfigured()
        ? "Photo uploaded to Cloudinary!"
        : "Photo saved! (Demo mode — not persisted)"
    );
    setPage("gallery");
  };

  const handleSelect = (photo) => {
    setSelectedPhoto(photo);
    setPage("detail");
  };

  return (
    <>
      <GlobalStyles />
      <Navbar
        page={page}
        setPage={(p) => { setPage(p); setSelectedPhoto(null); }}
        photoCount={photos.length}
      />

      {page === "upload" && <UploadPage onUpload={handleUpload} />}
      {page === "gallery" && (
        <GalleryPage photos={photos} onSelect={handleSelect} onGoUpload={() => setPage("upload")} />
      )}
      {page === "detail" && selectedPhoto && (
        <DetailPage photo={selectedPhoto} onBack={() => setPage("gallery")} />
      )}

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </>
  );
}
