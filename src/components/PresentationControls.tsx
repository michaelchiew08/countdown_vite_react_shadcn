import { useState, useCallback, useEffect } from 'react';
import { Monitor, Maximize, Minimize, X } from 'lucide-react';

// Presentation API types (not fully supported in all browsers)
interface PresentationConnectionType {
  terminate: () => void;
  close: () => void;
  addEventListener: (event: string, callback: () => void) => void;
  removeEventListener: (event: string, callback: () => void) => void;
}

interface PresentationRequestType {
  start: () => Promise<PresentationConnectionType>;
}

declare global {
  interface Navigator {
    presentation?: {
      defaultRequest?: PresentationRequestType;
    };
  }

  interface Window {
    PresentationRequest?: new (urls: string[]) => PresentationRequestType;
  }
}

interface PresentationControlsProps {
  className?: string;
}

const PresentationControls = ({ className }: PresentationControlsProps) => {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [presentationConnection, setPresentationConnection] = useState<PresentationConnectionType | null>(null);
  const [isPresentationSupported, setIsPresentationSupported] = useState(false);

  useEffect(() => {
    // Check if Presentation API is supported
    setIsPresentationSupported('presentation' in navigator && 'PresentationRequest' in window);

    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error('Fullscreen error:', err);
    }
  }, []);

  const startPresentation = useCallback(async () => {
    if (!isPresentationSupported || !window.PresentationRequest) {
      alert('Presentation API is not supported in this browser. Try using Chrome or Edge.');
      return;
    }

    try {
      const presentationRequest = new window.PresentationRequest(['/presentation.html']);
      const connection = await presentationRequest.start();
      
      setPresentationConnection(connection);

      connection.addEventListener('close', () => {
        setPresentationConnection(null);
      });

      connection.addEventListener('terminate', () => {
        setPresentationConnection(null);
      });
    } catch (err) {
      if ((err as Error).name !== 'NotAllowedError') {
        console.error('Presentation error:', err);
        alert('Could not start presentation. Make sure you have a secondary display connected.');
      }
    }
  }, [isPresentationSupported]);

  const stopPresentation = useCallback(() => {
    if (presentationConnection) {
      presentationConnection.terminate();
      setPresentationConnection(null);
    }
  }, [presentationConnection]);

  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      {/* Fullscreen button */}
      <button
        onClick={toggleFullscreen}
        className="flex items-center gap-2 px-5 py-2.5 bg-primary/20 hover:bg-primary/30 backdrop-blur-md border border-primary/40 rounded-full text-primary-foreground font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 text-sm"
      >
        {isFullscreen ? (
          <>
            <Minimize className="w-4 h-4" />
            Exit Fullscreen
          </>
        ) : (
          <>
            <Maximize className="w-4 h-4" />
            Fullscreen
          </>
        )}
      </button>

      {/* Presentation button */}
      {presentationConnection ? (
        <button
          onClick={stopPresentation}
          className="flex items-center gap-2 px-5 py-2.5 bg-destructive/20 hover:bg-destructive/30 backdrop-blur-md border border-destructive/40 rounded-full text-primary-foreground font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-destructive/20 text-sm"
        >
          <X className="w-4 h-4" />
          Stop Presenting
        </button>
      ) : (
        <button
          onClick={startPresentation}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary/20 hover:bg-primary/30 backdrop-blur-md border border-primary/40 rounded-full text-primary-foreground font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 text-sm"
          title={isPresentationSupported ? 'Present on external display' : 'Not supported in this browser'}
        >
          <Monitor className="w-4 h-4" />
          Present on Display
        </button>
      )}
    </div>
  );
};

export default PresentationControls;
