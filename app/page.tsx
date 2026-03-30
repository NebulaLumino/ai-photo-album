'use client';
import { useState } from 'react';

const SYSTEM_PROMPT = `You are a creative director and scrapbooking expert specializing in photo album and memory book design. Generate detailed layout descriptions and organization plans for photo albums and memory books. Include: theme concept, photo grouping suggestions, layout descriptions per spread, caption ideas, decorative element suggestions, page flow narrative, material/print recommendations, size and format guidance, and a narrative arc for the memory book. Output as well-formatted markdown.`;

export default function PhotoAlbumPage() {
  const [theme, setTheme] = useState('');
  const [years, setYears] = useState('');
  const [format, setFormat] = useState('12x12');
  const [tone, setTone] = useState('nostalgic');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    if (!theme) { setError('Please enter a photo album theme.'); return; }
    setLoading(true); setError(''); setOutput('');
    const prompt = `Create a photo album and memory book layout plan:\n\nTheme: ${theme}\nYears Covered: ${years || 'Not specified'}\nAlbum Format: ${format}\nTone: ${tone}\n\nInclude: cover concept, page-by-page layout descriptions, photo groupings, caption suggestions, decorative elements, page flow narrative, and printing/binding recommendations.`;
    try {
      const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt, systemPrompt: SYSTEM_PROMPT }) });
      const data = await res.json();
      setOutput(data.output || data.error || 'No response received.');
    } catch { setError('Failed to generate. Please try again.'); } finally { setLoading(false); }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 bg-clip-text text-transparent mb-2">📸 AI Photo Album</h1>
          <p className="text-gray-400 text-lg">Design beautiful photo album and memory book layouts with AI guidance.</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Album Theme</label>
              <input value={theme} onChange={e => setTheme(e.target.value)} placeholder="Family vacation, wedding, baby milestones, year in review..." className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Years / Period</label>
              <input value={years} onChange={e => setYears(e.target.value)} placeholder="2020-2024, Summer 2023..." className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Album Format</label>
              <select value={format} onChange={e => setFormat(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option value="8x8">8&quot; × 8&quot; Square</option>
                <option value="12x12">12&quot; × 12&quot; Square</option>
                <option value="8x10">8&quot; × 10&quot; Landscape</option>
                <option value="10x8">10&quot; × 8&quot; Portrait</option>
                <option value="a4">A4</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Tone</label>
              <select value={tone} onChange={e => setTone(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-gray-800/70 border border-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-500">
                <option value="nostalgic">Nostalgic / Sentimental</option>
                <option value="modern">Modern / Minimal</option>
                <option value="playful">Playful / Colorful</option>
                <option value="elegant">Elegant / Sophisticated</option>
                <option value="documentary">Documentary / Raw</option>
              </select>
            </div>
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-amber-500 to-amber-700 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity">
            {loading ? 'Designing Layout...' : '📸 Generate Photo Album Layout'}
          </button>
        </form>
        {output && (
          <div className="bg-gray-800/60 border border-gray-700 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-amber-300 mb-4">Your Photo Album Layout</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
