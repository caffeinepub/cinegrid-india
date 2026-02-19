import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Film, User, Upload, Shield, MessageSquare } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: 'marketplace' | 'profile' | 'upload' | 'admin' | 'chat') => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <button
            onClick={() => onNavigate('marketplace')}
            className="flex items-center gap-2 font-bold text-xl tracking-tight hover:opacity-80 transition-opacity"
          >
            <Film className="h-6 w-6" />
            <span className="hidden sm:inline">CineGrid India</span>
          </button>

          {isAuthenticated && (
            <nav className="hidden md:flex items-center gap-2">
              <Button
                variant={currentPage === 'marketplace' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('marketplace')}
              >
                Marketplace
              </Button>
              <Button
                variant={currentPage === 'upload' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('upload')}
              >
                <Upload className="h-4 w-4 mr-2" />
                Upload Project
              </Button>
              <Button
                variant={currentPage === 'admin' ? 'secondary' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('admin')}
              >
                <Shield className="h-4 w-4 mr-2" />
                Admin
              </Button>
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigate('profile')}
              >
                <User className="h-4 w-4 mr-2" />
                <span className="hidden sm:inline">Profile</span>
              </Button>
              <Button variant="outline" size="sm" onClick={clear}>
                Logout
              </Button>
            </>
          ) : (
            <Button onClick={login} disabled={isLoggingIn} size="sm">
              {isLoggingIn ? 'Connecting...' : 'Login'}
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
