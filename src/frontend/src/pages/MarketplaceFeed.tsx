import { useState } from 'react';
import { useGetAllProjects, useGetAllUsers } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '@/components/ui/skeleton';
import { Star, TrendingUp } from 'lucide-react';

interface MarketplaceFeedProps {
  onProjectClick: (projectId: string) => void;
}

export default function MarketplaceFeed({ onProjectClick }: MarketplaceFeedProps) {
  const { data: projects, isLoading } = useGetAllProjects();
  const { data: users } = useGetAllUsers();

  const [genreFilter, setGenreFilter] = useState<string>('all');
  const [languageFilter, setLanguageFilter] = useState<string>('all');
  const [budgetFilter, setBudgetFilter] = useState<string>('all');
  const [stageFilter, setStageFilter] = useState<string>('all');

  const filteredProjects = projects?.filter(project => {
    if (genreFilter !== 'all' && project.genre !== genreFilter) return false;
    if (languageFilter !== 'all' && project.language !== languageFilter) return false;
    if (budgetFilter !== 'all' && project.budgetRange !== budgetFilter) return false;
    if (stageFilter !== 'all' && project.scriptStatus !== stageFilter) return false;
    return true;
  });

  const genres = Array.from(new Set(projects?.map(p => p.genre) || []));
  const languages = Array.from(new Set(projects?.map(p => p.language) || []));
  const budgetRanges = Array.from(new Set(projects?.map(p => p.budgetRange) || []));
  const stages = Array.from(new Set(projects?.map(p => p.scriptStatus) || []));

  if (isLoading) {
    return (
      <div className="container py-8 px-4">
        <div className="space-y-6">
          <Skeleton className="h-12 w-64" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <Skeleton key={i} className="h-80" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 px-4">
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/20 via-background to-accent/20 p-8 md:p-12">
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Discover Your Next Film Project
            </h1>
            <p className="text-lg text-muted-foreground">
              Connect with creators, producers, and investors across India's thriving film industry
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-lg border p-6">
          <h2 className="text-lg font-semibold mb-4">Filter Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Genre</label>
              <Select value={genreFilter} onValueChange={setGenreFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Genres" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genres</SelectItem>
                  {genres.map(genre => (
                    <SelectItem key={genre} value={genre}>{genre}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Language</label>
              <Select value={languageFilter} onValueChange={setLanguageFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Languages" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Languages</SelectItem>
                  {languages.map(lang => (
                    <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Budget Range</label>
              <Select value={budgetFilter} onValueChange={setBudgetFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Budgets" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Budgets</SelectItem>
                  {budgetRanges.map(budget => (
                    <SelectItem key={budget} value={budget}>{budget}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Stage</label>
              <Select value={stageFilter} onValueChange={setStageFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="All Stages" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Stages</SelectItem>
                  {stages.map(stage => (
                    <SelectItem key={stage} value={stage}>{stage}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {filteredProjects?.length || 0} Projects Available
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects?.map(project => {
              const creator = users?.find(u => u.id === project.creatorId);
              return (
                <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <img 
                      src="/assets/generated/project-placeholder.dim_400x300.png" 
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    {project.isFeatured && (
                      <div className="absolute top-3 right-3">
                        <Badge className="bg-amber-500 text-white border-0 gap-1">
                          <Star className="h-3 w-3 fill-white" />
                          Featured
                        </Badge>
                      </div>
                    )}
                  </div>

                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-xl line-clamp-1">{project.title}</CardTitle>
                      <Badge variant="outline">{project.genre}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.logline}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground">Language:</span>
                        <p className="font-medium">{project.language}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Budget:</span>
                        <p className="font-medium">{project.budgetRange}</p>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Readiness Score</span>
                        <span className="text-sm font-bold">{project.readinessScore}%</span>
                      </div>
                      <Progress value={project.readinessScore} className="h-2" />
                    </div>

                    <Button 
                      className="w-full" 
                      onClick={() => onProjectClick(project.id)}
                    >
                      View Project
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {filteredProjects?.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects match your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
