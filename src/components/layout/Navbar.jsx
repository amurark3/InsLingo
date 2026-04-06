import { useTranslation } from 'react-i18next';
import { useAuth0 } from '@auth0/auth0-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Globe, LogIn, LogOut } from 'lucide-react';

export default function Navbar() {
  const { i18n } = useTranslation();
  const { isAuthenticated, loginWithRedirect, logout, user } = useAuth0();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'es' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <nav className="w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center space-x-2">
          <img src="/logo.png" className="h-8 w-8" alt="Logo" />
          <span className="text-2xl font-bold tracking-tight text-primary">InsLingo</span>
        </Link>
        
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="icon" onClick={toggleLanguage} title={"Change Language"}>
            <Globe className="h-5 w-5 text-muted-foreground" />
            <span className="ml-2 text-sm font-medium uppercase">{i18n.language}</span>
          </Button>

          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium hidden sm:inline-block">
                {user?.name || user?.email}
              </span>
              <Button 
                variant="outline" 
                onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          ) : (
            <Button onClick={() => loginWithRedirect()}>
              <LogIn className="mr-2 h-4 w-4" />
              Login
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
