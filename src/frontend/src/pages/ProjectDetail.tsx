import { useGetProject, useGetUser, useExpressInterest } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowLeft, Star, CheckCircle2, Users, FileText, DollarSign, MapPin, ExternalLink } from 'lucide-react';

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
  onProfileClick: (userId: string) => void;
  onChatClick: (chatId: string) => void;
}

export default function ProjectDetail({ projectId, onBack, onProfileClick, onChatClick }: ProjectDetailProps) {
  const { data: project, isLoading } = useGetProject(projectId);
  const { data: creator } = useGetUser(project?.creatorId || '');
  const { identity } = useInternetIdentity();
  const expressInterest = useExpressInterest();

  const isAuthenticated = !!identity && !identity.getPrincipal().isAnonymous();

  const handleExpressInterest = () => {
    if (!isAuthenticated) {
      return;
    }
    expressInterest.mutate({
      projectId,
      userId: '2', // Mock user ID
    });
  };

  if (isLoading) {
    return (
      <div className="container py-8 px-4">
        <Skeleton className="h-96 w-full rounded-2xl" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container py-8 px-4">
        <p>Project not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <div className="relative h-96 bg-gradient-to-br from-primary/20 via-background to-accent/20">
        <img 
          src="/assets/generated/hero-banner.dim_1200x400.png" 
          alt={project.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0">
          <div className="container px-4 pb-8">
            <Button variant="ghost" onClick={onBack} className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Marketplace
            </Button>
            
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl md:text-5xl font-bold">{project.title}</h1>
                  {project.isFeatured && (
                    <Badge className="bg-amber-500 text-white border-0 gap-1">
                      <Star className="h-4 w-4 fill-white" />
                      Featured
                    </Badge>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{project.genre}</Badge>
                  <Badge variant="outline">{project.language}</Badge>
                  <Badge variant="outline">{project.scriptStatus}</Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Logline */}
            <Card>
              <CardHeader>
                <CardTitle>Synopsis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed">{project.logline}</p>
              </CardContent>
            </Card>

            {/* Project Details */}
            <Card>
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Budget Range</p>
                      <p className="font-semibold">{project.budgetRange}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Funding Required</p>
                      <p className="font-semibold">
                        ₹{(project.fundingRequired / 10000000).toFixed(1)} Cr
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Script Status</p>
                      <p className="font-semibold">{project.scriptStatus}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Team Attached</p>
                      <p className="font-semibold">{project.teamAttached ? 'Yes' : 'No'}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">Readiness Score</span>
                    <span className="text-2xl font-bold">{project.readinessScore}%</span>
                  </div>
                  <Progress value={project.readinessScore} className="h-3" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Based on script completion, team attachment, budget clarity, and pitch deck
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Creator Profile */}
            {creator && (
              <Card>
                <CardHeader>
                  <CardTitle>Creator</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src="/assets/generated/avatar-placeholder.dim_200x200.png" />
                      <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{creator.name}</h3>
                        {creator.isVerified && (
                          <img 
                            src="/assets/generated/verification-badge.dim_64x64.png" 
                            alt="Verified"
                            className="h-5 w-5"
                            title="Verified Creator"
                          />
                        )}
                      </div>
                      <Badge variant="secondary" className="text-xs">{creator.role}</Badge>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{creator.location}</span>
                    </div>
                    <p className="text-muted-foreground">{creator.bio}</p>
                    <p><span className="font-medium">Experience:</span> {creator.experience}</p>
                  </div>

                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => onProfileClick(creator.id)}
                  >
                    View Full Profile
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Express Interest */}
            <Card>
              <CardHeader>
                <CardTitle>Interested in this project?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Express your interest to connect with the creator and discuss collaboration opportunities.
                </p>
                <Button 
                  className="w-full" 
                  size="lg"
                  onClick={handleExpressInterest}
                  disabled={!isAuthenticated || expressInterest.isPending}
                >
                  {expressInterest.isPending ? 'Sending...' : 'Express Interest'}
                </Button>
                {!isAuthenticated && (
                  <p className="text-xs text-muted-foreground text-center">
                    Please login to express interest
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Monetization Placeholder */}
            <Card className="border-amber-500/50 bg-amber-500/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-amber-500" />
                  Premium Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500" />
                  <span>Featured Project Badge</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-500" />
                  <span>Verified Creator Badge</span>
                </div>
                <p className="text-muted-foreground text-xs pt-2">
                  Premium features coming soon
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
