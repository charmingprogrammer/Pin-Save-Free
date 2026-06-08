import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Download, Loader2, Link as LinkIcon, RotateCcw, Play } from 'lucide-react';

export const DownloadForm = () => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const { toast } = useToast();

  const handleDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      toast({ title: "URL Required", description: "Please enter a Pinterest video URL", variant: "destructive" });
      return;
    }

    if (!trimmedUrl.includes('pinterest.com') && !trimmedUrl.includes('pin.it')) {
      toast({ title: "Invalid URL", description: "Please enter a valid Pinterest URL", variant: "destructive" });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/download-pinterest-video`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: trimmedUrl }),
        }
      );

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Failed to process video');

      setVideoUrl(data.videoUrl);
      toast({ title: "Video loaded", description: "Preview it below and click download." });
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleDirectDownload = async () => {
    if (!videoUrl) return;
    try {
      toast({ title: "Preparing download...", description: "Fetching video file." });
      const proxyUrl = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/download-pinterest-video?download=${encodeURIComponent(videoUrl)}`;
      const response = await fetch(proxyUrl);
      if (!response.ok) throw new Error('Download failed');
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = 'pinterest-video.mp4';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
      toast({ title: "Downloading!", description: "Your video download has started." });
    } catch {
      toast({ title: "Download failed", description: "Could not download the video.", variant: "destructive" });
    }
  };

  const handleReset = () => {
    setVideoUrl(null);
    setUrl('');
  };

  if (videoUrl) {
    return (
      <div className="space-y-5">
        <div className="rounded-xl overflow-hidden bg-foreground/5 border border-border">
          <video src={videoUrl} controls className="w-full aspect-video" preload="metadata">
            Your browser does not support the video tag.
          </video>
        </div>

        <div className="flex gap-2">
          <Button
            onClick={handleDirectDownload}
            className="flex-1 h-12 text-sm font-semibold bg-primary hover:bg-primary/90"
          >
            <Download className="mr-2 h-4 w-4" />
            Download Video
          </Button>
          <Button onClick={handleReset} variant="outline" size="icon" className="h-12 w-12">
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleDownload} className="space-y-4">
      <div className="relative">
        <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="url"
          placeholder="https://www.pinterest.com/pin/..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="pl-10 h-12 text-sm bg-background border-2 border-input focus:border-primary transition-colors"
          disabled={isLoading}
        />
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full h-12 text-sm font-semibold bg-primary hover:bg-primary/90"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Play className="mr-2 h-4 w-4" />
            Load Video
          </>
        )}
      </Button>
    </form>
  );
};
