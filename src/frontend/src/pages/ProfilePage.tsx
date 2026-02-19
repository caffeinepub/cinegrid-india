import { useGetUser } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, MapPin, Briefcase, ExternalLink, CheckCircle2 } from 'lucide-react';

interface ProfilePageProps {
  userId: string;
  onBack: () => void;
}

export default function ProfilePage({ userId, onBack }: ProfilePageProps) {
  const { data: user, isLoading } = useGetUser(userId);

  if (isLoading) {
    return (
      <div className="container py-8 px-4">
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container py-8 px-4">
        <p>User not found</p>
      </div>
    );
  }

  return (
    <div className="container py-8 px-4 max-w-4xl">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back
      </Button>

      <div className="space-y-6">
        {/* Profile Header */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-6">
              <Avatar className="h-32 w-32">
                <AvatarImage src="/assets/generated/avatar-placeholder.dim_200x200.png" />
                <AvatarFallback className="text-3xl">{user.name.charAt(0)}</AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold">{user.name}</h1>
                    {user.isVerified && (
                      <div className="flex items-center gap-1">
                        <img 
                          src="/assets/generated/verification-badge.dim_64x64.png" 
                          alt="Verified"
                          className="h-6 w-6"
                        />
                        <span className="text-sm text-muted-foreground">Verified</span>
                      </div>
                    )}
                  </div>
                  <Badge variant="secondary" className="text-sm">{user.role}</Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{user.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Briefcase className="h-4 w-4" />
                    <span>{user.experience} of experience</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bio */}
        <Card>
          <CardHeader>
            <CardTitle>About</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">{user.bio}</p>
          </CardContent>
        </Card>

        {/* Portfolio */}
        <Card>
          <CardHeader>
            <CardTitle>Portfolio</CardTitle>
          </CardHeader>
          <CardContent>
            <a 
              href={user.portfolioLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-primary hover:underline"
            >
              {user.portfolioLink}
              <ExternalLink className="h-4 w-4" />
            </a>
          </CardContent>
        </Card>

        {/* Verification Status */}
        {user.isVerified && (
          <Card className="border-green-500/50 bg-green-500/5">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                <div>
                  <p className="font-semibold">Verified Creator</p>
                  <p className="text-sm text-muted-foreground">
                    This user has been verified by CineGrid India administrators
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
