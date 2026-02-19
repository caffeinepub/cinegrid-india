import { useGetAllUsers, useGetAllProjects, useToggleVerification, useDeleteProject } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, CheckCircle2, XCircle, Trash2, Shield } from 'lucide-react';

interface AdminPanelProps {
  onBack: () => void;
}

export default function AdminPanel({ onBack }: AdminPanelProps) {
  const { data: users, isLoading: usersLoading } = useGetAllUsers();
  const { data: projects, isLoading: projectsLoading } = useGetAllProjects();
  const toggleVerification = useToggleVerification();
  const deleteProject = useDeleteProject();

  const handleToggleVerification = (userId: string, currentStatus: boolean) => {
    toggleVerification.mutate({ userId, verified: !currentStatus });
  };

  const handleDeleteProject = (projectId: string) => {
    if (confirm('Are you sure you want to remove this project?')) {
      deleteProject.mutate(projectId);
    }
  };

  if (usersLoading || projectsLoading) {
    return (
      <div className="container py-8 px-4">
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="container py-8 px-4 max-w-6xl">
      <div className="flex items-center gap-4 mb-6">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <div className="flex items-center gap-2">
          <Shield className="h-6 w-6" />
          <h1 className="text-3xl font-bold">Admin Panel</h1>
        </div>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList>
          <TabsTrigger value="users">User Verification</TabsTrigger>
          <TabsTrigger value="projects">Project Moderation</TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Manage User Verification</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users?.map(user => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src="/assets/generated/avatar-placeholder.dim_200x200.png" />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{user.name}</h3>
                          {user.isVerified && (
                            <img 
                              src="/assets/generated/verification-badge.dim_64x64.png" 
                              alt="Verified"
                              className="h-5 w-5"
                            />
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Badge variant="secondary" className="text-xs">{user.role}</Badge>
                          <span>{user.location}</span>
                        </div>
                      </div>
                    </div>

                    <Button
                      variant={user.isVerified ? 'destructive' : 'default'}
                      size="sm"
                      onClick={() => handleToggleVerification(user.id, user.isVerified)}
                      disabled={toggleVerification.isPending}
                    >
                      {user.isVerified ? (
                        <>
                          <XCircle className="h-4 w-4 mr-2" />
                          Revoke
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="h-4 w-4 mr-2" />
                          Verify
                        </>
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Projects Tab */}
        <TabsContent value="projects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Moderate Projects</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {projects?.map(project => {
                  const creator = users?.find(u => u.id === project.creatorId);
                  return (
                    <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold">{project.title}</h3>
                          {project.isFeatured && (
                            <Badge className="bg-amber-500 text-white border-0">Featured</Badge>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                          <Badge variant="outline">{project.genre}</Badge>
                          <Badge variant="outline">{project.language}</Badge>
                          <span>by {creator?.name}</span>
                        </div>
                      </div>

                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDeleteProject(project.id)}
                        disabled={deleteProject.isPending}
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Remove
                      </Button>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
