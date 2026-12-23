import { christmasMusic } from './christmasMusic';

export const YOUTUBE_VIDEO_ID = '3Uo0JAUWijM';

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  destroy: () => void;
}

interface YTEvent {
  data: number;
  target: YTPlayer;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      width?: number | string;
      height?: number | string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YTEvent) => void;
        onStateChange?: (event: YTEvent) => void;
        onError?: (event: YTEvent) => void;
      };
    }
  ) => YTPlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

class YouTubeBackgroundMusic {
  private player: YTPlayer | null = null;
  private isReady = false;
  private isInitializing = false;
  private wantPlaying = false;
  private useFallback = false;
  private isPlaying = false;
  private apiLoadFailed = false;
  private fallbackTimer: number | null = null;
  private onStatusChange: ((playing: boolean) => void) | null = null;

  public setStatusListener(cb: ((playing: boolean) => void) | null): void {
    this.onStatusChange = cb;
  }

  private emitStatus(playing: boolean): void {
    this.isPlaying = playing;
    this.onStatusChange?.(playing);
  }

  public init(container: HTMLElement | null): void {
    if (!container || typeof window === 'undefined' || this.isInitializing || this.player) {
      return;
    }
    this.isInitializing = true;

    const createPlayer = () => {
      if (!window.YT || !window.YT.Player || !container) {
        this.isInitializing = false;
        this.apiLoadFailed = true;
        return;
      }

      try {
        const mountNode = document.createElement('div');
        container.innerHTML = '';
        container.appendChild(mountNode);

        this.player = new window.YT.Player(mountNode, {
          videoId: YOUTUBE_VIDEO_ID,
          width: 200,
          height: 200,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            modestbranding: 1,
            playlist: YOUTUBE_VIDEO_ID,
            playsinline: 1,
            rel: 0,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (e) => {
              this.isReady = true;
              this.isInitializing = false;
              try {
                e.target.setVolume(75);
              } catch {
                // Ignore volume errors on restricted devices
              }
              if (this.wantPlaying && !this.useFallback) {
                this.clearFallbackTimer();
                try {
                  e.target.unMute();
                  e.target.playVideo();
                  this.emitStatus(true);
                } catch {
                  this.activateFallback();
                }
              }
            },
            onStateChange: (e) => {
              if (!window.YT) return;
              if (e.data === window.YT.PlayerState.PLAYING) {
                this.clearFallbackTimer();
                this.useFallback = false;
                christmasMusic.stop();
                this.emitStatus(true);
              } else if (e.data === window.YT.PlayerState.ENDED && this.wantPlaying) {
                try {
                  e.target.seekTo(0, true);
                  e.target.playVideo();
                } catch {
                  // Ignore seek errors
                }
              }
            },
            onError: () => {
              this.isInitializing = false;
              if (this.wantPlaying) {
                this.activateFallback();
              } else {
                this.useFallback = true;
              }
            },
          },
        });
      } catch {
        this.isInitializing = false;
        this.apiLoadFailed = true;
      }
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
      return;
    }

    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      createPlayer();
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        this.isInitializing = false;
        this.apiLoadFailed = true;
        if (this.wantPlaying) {
          this.activateFallback();
        }
      };
      document.head.appendChild(script);
    }
  }

  private clearFallbackTimer(): void {
    if (this.fallbackTimer !== null) {
      window.clearTimeout(this.fallbackTimer);
      this.fallbackTimer = null;
    }
  }

  private activateFallback(): void {
    this.clearFallbackTimer();
    this.useFallback = true;
    void christmasMusic.start().then(() => {
      this.emitStatus(true);
    });
  }

  // Called synchronously inside a user gesture handler for reliable iOS/mobile autoplay
  public start(): void {
    this.wantPlaying = true;
    this.clearFallbackTimer();

    if (this.useFallback || this.apiLoadFailed) {
      this.activateFallback();
      return;
    }

    if (this.player && this.isReady) {
      try {
        this.player.unMute();
        this.player.setVolume(75);
        this.player.playVideo();
        this.emitStatus(true);
      } catch {
        this.activateFallback();
      }
      return;
    }

    // Wait briefly for YouTube API to become ready; if blocked, switch gracefully to fallback music
    this.emitStatus(true);
    this.fallbackTimer = window.setTimeout(() => {
      if (this.wantPlaying && !this.isReady) {
        this.activateFallback();
      }
    }, 4500);
  }

  public stop(): void {
    this.wantPlaying = false;
    this.clearFallbackTimer();
    christmasMusic.stop();
    if (this.player && this.isReady) {
      try {
        this.player.pauseVideo();
      } catch {
        // Ignore pause errors
      }
    }
    this.emitStatus(false);
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public destroy(): void {
    this.stop();
    if (this.player) {
      try {
        this.player.destroy();
      } catch {
        // Ignore destroy errors
      }
      this.player = null;
    }
    this.isReady = false;
    this.isInitializing = false;
    this.onStatusChange = null;
  }
}

export const youtubeMusic = new YouTubeBackgroundMusic();
