import { useState } from 'react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import Header from './components/Header';
import Footer from './components/Footer';
import MarketplaceFeed from './pages/MarketplaceFeed';
import ProjectDetail from './pages/ProjectDetail';
import ProfilePage from './pages/ProfilePage';
import UploadProject from './pages/UploadProject';
import AdminPanel from './pages/AdminPanel';
import ChatPage from './pages/ChatPage';

type Page = 'marketplace' | 'project-detail' | 'profile' | 'upload' | 'admin' | 'chat';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('marketplace');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  const navigateToProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    setCurrentPage('project-detail');
  };

  const navigateToProfile = (userId: string) => {
    setSelectedUserId(userId);
    setCurrentPage('profile');
  };

  const navigateToChat = (chatId: string) => {
    setSelectedChatId(chatId);
    setCurrentPage('chat');
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Header currentPage={currentPage} onNavigate={navigateTo} />
        
        <main className="flex-1">
          {currentPage === 'marketplace' && (
            <MarketplaceFeed onProjectClick={navigateToProject} />
          )}
          {currentPage === 'project-detail' && selectedProjectId && (
            <ProjectDetail 
              projectId={selectedProjectId} 
              onBack={() => navigateTo('marketplace')}
              onProfileClick={navigateToProfile}
              onChatClick={navigateToChat}
            />
          )}
          {currentPage === 'profile' && selectedUserId && (
            <ProfilePage 
              userId={selectedUserId}
              onBack={() => navigateTo('marketplace')}
            />
          )}
          {currentPage === 'upload' && (
            <UploadProject onBack={() => navigateTo('marketplace')} />
          )}
          {currentPage === 'admin' && (
            <AdminPanel onBack={() => navigateTo('marketplace')} />
          )}
          {currentPage === 'chat' && selectedChatId && (
            <ChatPage 
              chatId={selectedChatId}
              onBack={() => navigateTo('marketplace')}
            />
          )}
        </main>

        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
