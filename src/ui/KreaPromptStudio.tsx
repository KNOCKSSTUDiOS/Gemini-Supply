import React, { useState } from 'react';
import { Sparkles, Wand2, Image as ImageIcon, Film, Download, ArrowRight, Layers, Sliders } from 'lucide-react';
import { ProjectType } from '../types';

interface KreaPromptStudioProps {
  onSendToVideoGenerator: (prompt: string, imageBase64?: string) => void;
  onSendTo3DStage?: () => void;
}

export const KreaPromptStudio: React.FC<KreaPromptStudioProps> = ({
  onSendToVideoGenerator,
  onSendTo3DStage,
}) => {
  const [prompt, setPrompt] = useState<string>('Cinematic cyberpunk cityscape at twilight, neon reflections in rain, 35mm anamorphic lens, hyper-detailed');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16' | '1:1'>('16:9');
  const [projectType, setProjectType] = useState<ProjectType>('scifi');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isEnhancing, setIsEnhancing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const stylePresets: Array<{ type: ProjectType; label: string; modifier: string }> = [
    { type: 'anime', label: 'Anime / Ghibli', modifier: 'Makoto Shinkai style, vibrant cel-shaded anime aesthetic, dramatic clouds, lens flare' },
    { type: 'scifi', label: 'Sci-Fi / Cyberpunk', modifier: 'Syd Mead futuristic conceptual design, volumetric lighting, neon chrome accents, 8k resolution' },
    { type: 'film', label: 'Cinematic 35mm', modifier: 'Shot on 35mm Kodak film, shallow depth of field, naturalistic rim lighting, movie still' },
    { type: 'commercial', label: 'Commercial Gloss', modifier: 'Commercial studio lighting, clean geometric composition, high-end product showcase' },
    { type: 'game', label: 'Game Unreal 5', modifier: 'Unreal Engine 5 render, raytraced ambient occlusion, subsurface scattering, hero prop' },
    { type: 'architecture', label: 'Architecture', modifier: 'Architectural digest photography, minimalist brutalist concrete, soft daylight, interior design' },
  ];

  const handleEnhancePrompt = async () => {
    if (!prompt.trim()) return;
    setIsEnhancing(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: `You are an elite creative director and prompt engineer for AI video & image generation. Rewrite and enhance the following brief prompt into a breathtaking, production-grade visual prompt with camera direction, lighting, mood, color palette, and framing. Output ONLY the enhanced prompt string without commentary:\n\n"${prompt}"`,
        }),
      });
      const data = await res.json();
      if (data.text) {
        setPrompt(data.text.trim());
      }
    } catch (err: any) {
      console.error('Enhance prompt failed:', err);
      setErrorMsg('Failed to enhance prompt. Check network.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerateImage = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const fullPrompt = `${prompt}, aspect ratio ${aspectRatio}`;
      const res = await fetch('/api/generate-images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: fullPrompt,
          numberOfImages: 1,
        }),
      });
      const data = await res.json();
      const b64 = data?.generatedImages?.[0]?.image?.imageBytes;
      if (b64) {
        const mime = data?.generatedImages?.[0]?.image?.mimeType || 'image/png';
        setGeneratedImage(`data:${mime};base64,${b64}`);
      } else {
        throw new Error(data.error || 'No image was returned.');
      }
    } catch (err: any) {
      console.error('Image generation error:', err);
      setErrorMsg(err.message || 'Image generation failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyPreset = (preset: { type: ProjectType; modifier: string }) => {
    setProjectType(preset.type);
    if (!prompt.includes(preset.modifier)) {
      setPrompt((prev) => `${prev.trim()}, ${preset.modifier}`);
    }
  };

  return (
    <div className="bg-[#18191d] border border-gray-800 rounded-2xl p-6 shadow-2xl flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-800">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-yellow-400" />
            <h2 className="text-lg font-bold text-white tracking-wide">Krea-Style Prompt & Visual Studio</h2>
          </div>
          <p className="text-xs text-gray-400 mt-0.5">
            Realtime prompt engineering, high-fidelity concept generation, and instant transfer to Omni Video
          </p>
        </div>

        {/* Aspect Ratio Selector */}
        <div className="flex items-center gap-1 bg-gray-900 border border-gray-800 rounded-xl p-1 text-xs">
          {(['16:9', '9:16', '1:1'] as const).map((ratio) => (
            <button
              key={ratio}
              onClick={() => setAspectRatio(ratio)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                aspectRatio === ratio
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              {ratio === '16:9' ? '16:9 Landscape' : ratio === '9:16' ? '9:16 Reels' : '1:1 Square'}
            </button>
          ))}
        </div>
      </div>

      {/* Style Preset Chips */}
      <div>
        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2">
          Production Archetypes & Styles
        </label>
        <div className="flex flex-wrap gap-2">
          {stylePresets.map((preset) => (
            <button
              key={preset.type}
              onClick={() => handleApplyPreset(preset)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                projectType === preset.type
                  ? 'bg-blue-600/20 border-blue-500 text-blue-300'
                  : 'bg-gray-900/60 border-gray-800 text-gray-400 hover:border-gray-700 hover:text-gray-200'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Prompt Editor & Enhance Button */}
      <div className="relative">
        <textarea
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your scene, camera angle, character details, atmosphere..."
          className="w-full bg-[#121316] border border-gray-700 rounded-xl p-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none pr-32"
        />
        <button
          onClick={handleEnhancePrompt}
          disabled={isEnhancing}
          className="absolute right-3 bottom-4 flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold rounded-lg shadow-md transition-all disabled:opacity-50"
          title="Enhance prompt with cinematic direction using Gemini"
        >
          <Wand2 className="w-3.5 h-3.5" />
          <span>{isEnhancing ? 'Enhancing...' : 'Magic Prompt'}</span>
        </button>
      </div>

      {/* Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={handleGenerateImage}
          disabled={isGenerating || !prompt.trim()}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ImageIcon className="w-4 h-4" />
          <span>{isGenerating ? 'Rendering Concept...' : 'Generate Concept Art'}</span>
        </button>

        <button
          onClick={() => onSendToVideoGenerator(prompt, generatedImage ? generatedImage.split(',')[1] : undefined)}
          className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl shadow-lg transition-all"
        >
          <Film className="w-4 h-4" />
          <span>Send Prompt Directly to Omni Video</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-950/60 border border-red-800 text-red-300 text-xs rounded-xl">
          {errorMsg}
        </div>
      )}

      {/* Generated Image Preview Card */}
      {generatedImage && (
        <div className="bg-[#121316] border border-gray-800 rounded-xl p-4 flex flex-col md:flex-row items-center gap-5">
          <div className="relative group max-h-72 overflow-hidden rounded-lg border border-gray-700">
            <img src={generatedImage} alt="Generated Concept" className="max-h-72 object-contain rounded-lg" />
            <a
              href={generatedImage}
              download="krea-concept.png"
              className="absolute top-2 right-2 p-2 bg-black/70 hover:bg-black text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              title="Download image"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-col gap-3 flex-1">
            <h4 className="text-sm font-bold text-white">Visual Concept Ready</h4>
            <p className="text-xs text-gray-400 line-clamp-3">"{prompt}"</p>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={() => onSendToVideoGenerator(prompt, generatedImage.split(',')[1])}
                className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-lg shadow-md transition-all"
              >
                <Film className="w-3.5 h-3.5" />
                <span>Animate with Omni Flash (Image-to-Video)</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
