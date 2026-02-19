import { useState } from 'react';
import { useGetChat, useSendMessage, useGetUser } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, Send } from 'lucide-react';

interface ChatPageProps {
  chatId: string;
  onBack: () => void;
}

export default function ChatPage({ chatId, onBack }: ChatPageProps) {
  const { data: chat, isLoading } = useGetChat(chatId);
  const { data: creator } = useGetUser(chat?.creatorId || '');
  const { data: interestedUser } = useGetUser(chat?.interestedUserId || '');
  const sendMessage = useSendMessage();

  const [message, setMessage] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    sendMessage.mutate({
      chatId,
      senderId: '2', // Mock user ID
      content: message,
    }, {
      onSuccess: () => {
        setMessage('');
      },
    });
  };

  if (isLoading) {
    return (
      <div className="container py-8 px-4">
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!chat) {
    return (
      <div className="container py-8 px-4">
        <p>Chat not found</p>
      </div>
    );
  }

  return (
    <div className="container py-8 px-4 max-w-4xl">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <Card className="h-[600px] flex flex-col">
        <CardHeader className="border-b">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="/assets/generated/avatar-placeholder.dim_200x200.png" />
              <AvatarFallback>{creator?.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-lg">{creator?.name}</CardTitle>
              <p className="text-sm text-muted-foreground">
                Chat about project
              </p>
            </div>
          </div>
        </CardHeader>

        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            {chat.messages.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                <p>No messages yet. Start the conversation!</p>
              </div>
            ) : (
              chat.messages.map(msg => {
                const isCurrentUser = msg.senderId === '2';
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        isCurrentUser
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      <p>{msg.content}</p>
                      <p className="text-xs opacity-70 mt-1">
                        {new Date(msg.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>

        <CardContent className="border-t p-4">
          <form onSubmit={handleSend} className="flex gap-2">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="flex-1"
            />
            <Button type="submit" size="icon" disabled={sendMessage.isPending || !message.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
