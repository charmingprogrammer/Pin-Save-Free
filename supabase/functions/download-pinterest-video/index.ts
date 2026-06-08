import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const reqUrl = new URL(req.url);
    const proxyVideoUrl = reqUrl.searchParams.get('download');

    // Proxy download mode: stream the video back to the client
    if (proxyVideoUrl) {
      console.log('Proxying video download:', proxyVideoUrl);
      const videoResponse = await fetch(proxyVideoUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        }
      });
      if (!videoResponse.ok) {
        return new Response(JSON.stringify({ error: 'Failed to fetch video' }), {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      return new Response(videoResponse.body, {
        headers: {
          ...corsHeaders,
          'Content-Type': 'video/mp4',
          'Content-Disposition': 'attachment; filename="pinterest-video.mp4"',
        },
      });
    }

    // Extract mode
    const { url } = await req.json();
    
    if (!url) {
      return new Response(
        JSON.stringify({ error: 'URL is required' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const isPinterestUrl = url.includes('pinterest.com') || url.includes('pin.it');
    if (!isPinterestUrl) {
      return new Response(
        JSON.stringify({ error: 'Invalid Pinterest URL' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Fetching Pinterest video from URL:', url);

    let finalUrl = url;
    if (url.includes('pin.it')) {
      console.log('Following pin.it redirect...');
      const redirectResponse = await fetch(url, {
        redirect: 'follow',
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
      });
      finalUrl = redirectResponse.url;
      console.log('Redirected to:', finalUrl);
    }

    const response = await fetch(finalUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.9',
      }
    });

    if (!response.ok) throw new Error('Failed to fetch Pinterest page');

    const html = await response.text();
    console.log('HTML length:', html.length);
    
    let videoUrl = null;
    const videoPatterns = [
      /"contentUrl"\s*:\s*"(https:\/\/[^"]*\.mp4[^"]*)"/i,
      /"url"\s*:\s*"(https:\/\/v\.pinimg\.com\/[^"]*\.mp4[^"]*)"/i,
      /"videoUrl"\s*:\s*"(https:\/\/[^"]*\.mp4[^"]*)"/i,
      /https:\/\/v\.pinimg\.com\/videos\/[^"'\s]+\.mp4/i,
      /https:\/\/v\d+\.pinimg\.com\/[^"'\s]+\.mp4/i,
    ];
    
    for (const pattern of videoPatterns) {
      const match = html.match(pattern);
      if (match) {
        videoUrl = match[1] || match[0];
        videoUrl = videoUrl.replace(/\\u002F/g, '/').replace(/\\/g, '');
        console.log('Found video URL with pattern:', pattern, '→', videoUrl);
        break;
      }
    }
    
    if (!videoUrl) {
      const metaTagMatch = html.match(/<meta\s+property="og:video"\s+content="([^"]+)"/i);
      if (metaTagMatch) {
        videoUrl = metaTagMatch[1];
        console.log('Found video URL in meta tag:', videoUrl);
      }
    }

    if (!videoUrl) {
      return new Response(
        JSON.stringify({ error: 'Could not extract video from this Pinterest URL. Make sure the URL contains a video.' }),
        { status: 404, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Found video URL:', videoUrl);
    return new Response(
      JSON.stringify({ videoUrl }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error processing request:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Failed to process Pinterest video' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
