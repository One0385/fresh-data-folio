
import { Music, ExternalLink, Users } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface SpotifyModalProps {
  children: React.ReactNode;
}

const SpotifyModal = ({ children }: SpotifyModalProps) => {
  const handleProfileClick = () => {
    window.open('https://open.spotify.com/user/31lyvhquaedbqg6owjk6j5jor2iq?si=c74a42af8e9b46db', '_blank');
  };

  const handleListenTogetherClick = () => {
    window.open('https://spotify.link/nTAA7HhqqUb', '_blank');
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Music className="h-5 w-5 text-green-500" />
            My Musical Journey
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-300 text-center">
            I might have questionable taste in music, but I welcome all brave souls who dare to explore my playlists! 🎵
          </p>
          <div className="flex flex-col gap-3">
            <Button
              onClick={handleProfileClick}
              className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
            >
              <ExternalLink className="h-4 w-4" />
              Visit My Profile
            </Button>
            <Button
              onClick={handleListenTogetherClick}
              variant="outline"
              className="w-full flex items-center gap-2 hover:bg-green-50 dark:hover:bg-green-900/20"
            >
              <Users className="h-4 w-4" />
              Listen Together?
            </Button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            Warning: May contain excessive amounts of random genres and guilty pleasures! 🎭
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SpotifyModal;
