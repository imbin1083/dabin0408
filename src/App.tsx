/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Image as ImageIcon, 
  Layout, 
  Settings2, 
  Download, 
  ExternalLink,
  RefreshCw,
  Zap,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BANNER_SIZES } from "@/src/types";
import { generateAdCopy, generateAdImage, AdCopy } from "@/src/services/gemini";
import { BannerPreview } from "@/src/components/BannerPreview";

export default function App() {
  const [description, setDescription] = useState("a laptop pouch with a cute design");
  const [url, setUrl] = useState("");
  const [style, setStyle] = useState("Cute");
  const [quality, setQuality] = useState<"1K" | "2K" | "4K">("1K");
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [isGenerating, setIsGenerating] = useState(false);
  const [adData, setAdData] = useState<{ copy: AdCopy; imageUrl: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!description) return;
    setIsGenerating(true);
    setError(null);
    try {
      const copy = await generateAdCopy(description, url, style);
      const imageUrl = await generateAdImage(copy.imagePrompt, aspectRatio, quality);
      setAdData({ copy, imageUrl });
    } catch (err) {
      console.error(err);
      setError("Failed to generate ad. Please check your API key and try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = (sizeName: string) => {
    // In a real app, we would use a library to capture the DOM element as an image
    // For this demo, we'll simulate the download by opening the image in a new tab
    if (adData?.imageUrl) {
      const link = document.createElement('a');
      link.href = adData.imageUrl;
      link.download = `adgenius-${sizeName.toLowerCase().replace(/\s+/g, '-')}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="border-bottom border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">AdGenius</h1>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="bg-indigo-50 text-indigo-700 border-indigo-100">
              AI Powered
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar - Controls */}
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-slate-200 shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings2 className="w-5 h-5 text-indigo-600" />
                  Campaign Details
                </CardTitle>
                <CardDescription>
                  Describe your product and we'll handle the rest.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="description">Product Description</Label>
                  <Textarea
                    id="description"
                    placeholder="e.g., A sleek, minimalist mechanical keyboard with RGB lighting and silent switches."
                    className="min-h-[120px] resize-none"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="url">Product URL (Optional)</Label>
                  <Input
                    id="url"
                    placeholder="https://example.com/product"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Campaign Style</Label>
                  <Select value={style} onValueChange={setStyle}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Professional">Professional</SelectItem>
                      <SelectItem value="Cute">Cute & Playful</SelectItem>
                      <SelectItem value="Minimalist">Minimalist</SelectItem>
                      <SelectItem value="Bold">Bold & Energetic</SelectItem>
                      <SelectItem value="Luxury">Luxury & Elegant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator className="my-4" />

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Image Quality</Label>
                    <Select value={quality} onValueChange={(v: any) => setQuality(v)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1K">1K (Standard)</SelectItem>
                        <SelectItem value="2K">2K (High)</SelectItem>
                        <SelectItem value="4K">4K (Ultra)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Aspect Ratio</Label>
                    <Select value={aspectRatio} onValueChange={setAspectRatio}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1:1">1:1 Square</SelectItem>
                        <SelectItem value="2:3">2:3 Portrait</SelectItem>
                        <SelectItem value="3:2">3:2 Landscape</SelectItem>
                        <SelectItem value="3:4">3:4 Portrait</SelectItem>
                        <SelectItem value="4:3">4:3 Classic</SelectItem>
                        <SelectItem value="9:16">9:16 Story</SelectItem>
                        <SelectItem value="16:9">16:9 Cinema</SelectItem>
                        <SelectItem value="21:9">21:9 Ultra</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button 
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-12 text-lg font-semibold"
                  onClick={handleGenerate}
                  disabled={isGenerating || !description}
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Generate Banners
                    </>
                  )}
                </Button>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-100 rounded-lg flex items-start gap-2 text-red-700 text-sm">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-slate-200 shadow-sm bg-indigo-900 text-white overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Layout className="w-24 h-24" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Pro Tip</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-indigo-100 text-sm leading-relaxed">
                  Detailed descriptions result in better image generation. Mention materials, lighting, and mood for the best results.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Main Area - Previews */}
          <div className="lg:col-span-8">
            {!adData && !isGenerating ? (
              <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-slate-200 rounded-2xl bg-white/50">
                <div className="bg-slate-100 p-6 rounded-full mb-4">
                  <ImageIcon className="w-12 h-12 text-slate-400" />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">No Banners Generated Yet</h2>
                <p className="text-slate-500 max-w-md">
                  Fill in your product details on the left and click generate to see your high-quality banner ads in all standard sizes.
                </p>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                    Generated Banners
                  </h2>
                  {adData && (
                    <Button variant="outline" className="gap-2">
                      <Download className="w-4 h-4" />
                      Download All
                    </Button>
                  )}
                </div>

                <Tabs defaultValue="all" className="w-full">
                  <TabsList className="bg-slate-100 p-1">
                    <TabsTrigger value="all">All Sizes</TabsTrigger>
                    <TabsTrigger value="rectangle">Rectangles</TabsTrigger>
                    <TabsTrigger value="leaderboard">Leaderboards</TabsTrigger>
                    <TabsTrigger value="skyscraper">Skyscrapers</TabsTrigger>
                  </TabsList>

                  <TabsContent value="all" className="mt-6">
                    <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
                      <AnimatePresence mode="popLayout">
                        {BANNER_SIZES.map((size, index) => (
                          <motion.div
                            key={size.id}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            className="space-y-2"
                          >
                            <div className="flex items-center justify-between px-1">
                              <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                                {size.name} ({size.width}x{size.height})
                              </span>
                            </div>
                            {adData ? (
                              <BannerPreview 
                                size={size} 
                                copy={adData.copy} 
                                imageUrl={adData.imageUrl} 
                                onDownload={() => handleDownload(size.name)}
                              />
                            ) : (
                              <div 
                                className="bg-slate-200 animate-pulse rounded-lg border-2 border-slate-300" 
                                style={{ width: size.width, height: size.height }} 
                              />
                            )}
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </TabsContent>
                  
                  {/* Other tab contents could be implemented similarly by filtering BANNER_SIZES */}
                  <TabsContent value="rectangle" className="mt-6">
                    <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
                      {BANNER_SIZES.filter(s => s.id.includes('rectangle') || s.id === 'square').map((size, index) => (
                        <div key={size.id} className="space-y-2">
                          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{size.name}</span>
                          {adData && <BannerPreview size={size} copy={adData.copy} imageUrl={adData.imageUrl} onDownload={() => handleDownload(size.name)} />}
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="leaderboard" className="mt-6">
                    <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
                      {BANNER_SIZES.filter(s => s.id.includes('leaderboard') || s.id === 'billboard').map((size, index) => (
                        <div key={size.id} className="space-y-2">
                          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{size.name}</span>
                          {adData && <BannerPreview size={size} copy={adData.copy} imageUrl={adData.imageUrl} onDownload={() => handleDownload(size.name)} />}
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="skyscraper" className="mt-6">
                    <div className="flex flex-wrap gap-8 justify-center lg:justify-start">
                      {BANNER_SIZES.filter(s => s.id.includes('skyscraper') || s.id === 'half-page').map((size, index) => (
                        <div key={size.id} className="space-y-2">
                          <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{size.name}</span>
                          {adData && <BannerPreview size={size} copy={adData.copy} imageUrl={adData.imageUrl} onDownload={() => handleDownload(size.name)} />}
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">AdGenius AI</span>
          </div>
          <p className="text-slate-400 text-sm">
            © 2026 AdGenius. All rights reserved. Powered by Google Gemini.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
