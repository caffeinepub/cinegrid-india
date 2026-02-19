import { useState } from 'react';
import { useCreateProject, calculateReadinessScore } from '../hooks/useQueries';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Upload } from 'lucide-react';
import type { ScriptStatus } from '../hooks/useQueries';

interface UploadProjectProps {
  onBack: () => void;
}

export default function UploadProject({ onBack }: UploadProjectProps) {
  const createProject = useCreateProject();

  const [title, setTitle] = useState('');
  const [logline, setLogline] = useState('');
  const [language, setLanguage] = useState('');
  const [genre, setGenre] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [scriptStatus, setScriptStatus] = useState<ScriptStatus>('Concept');
  const [fundingRequired, setFundingRequired] = useState('');
  const [teamAttached, setTeamAttached] = useState<boolean>(false);
  const [hasPitchDeck, setHasPitchDeck] = useState<boolean>(false);

  const readinessScore = calculateReadinessScore({
    scriptStatus,
    teamAttached,
    fundingRequired: Number(fundingRequired),
    hasPitchDeck,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    createProject.mutate({
      creatorId: '1', // Mock creator ID
      title,
      logline,
      language,
      genre,
      budgetRange,
      scriptStatus,
      fundingRequired: Number(fundingRequired),
      teamAttached,
      hasPitchDeck,
    }, {
      onSuccess: () => {
        onBack();
      },
    });
  };

  return (
    <div className="container py-8 px-4 max-w-3xl">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Marketplace
      </Button>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Upload New Project</CardTitle>
          <CardDescription>
            Share your film project with producers, investors, and collaborators
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Project Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Project Title *</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter your project title"
                required
              />
            </div>

            {/* Logline */}
            <div className="space-y-2">
              <Label htmlFor="logline">Logline * (max 300 words)</Label>
              <Textarea
                id="logline"
                value={logline}
                onChange={(e) => setLogline(e.target.value)}
                placeholder="Describe your project in a compelling way..."
                rows={5}
                maxLength={2000}
                required
              />
              <p className="text-xs text-muted-foreground">
                {logline.split(' ').filter(w => w).length} / 300 words
              </p>
            </div>

            {/* Language & Genre */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="language">Language *</Label>
                <Select value={language} onValueChange={setLanguage} required>
                  <SelectTrigger id="language">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Tamil">Tamil</SelectItem>
                    <SelectItem value="Telugu">Telugu</SelectItem>
                    <SelectItem value="Malayalam">Malayalam</SelectItem>
                    <SelectItem value="Kannada">Kannada</SelectItem>
                    <SelectItem value="Bengali">Bengali</SelectItem>
                    <SelectItem value="Marathi">Marathi</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="genre">Genre *</Label>
                <Select value={genre} onValueChange={setGenre} required>
                  <SelectTrigger id="genre">
                    <SelectValue placeholder="Select genre" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Drama">Drama</SelectItem>
                    <SelectItem value="Thriller">Thriller</SelectItem>
                    <SelectItem value="Comedy">Comedy</SelectItem>
                    <SelectItem value="Romance">Romance</SelectItem>
                    <SelectItem value="Action">Action</SelectItem>
                    <SelectItem value="Horror">Horror</SelectItem>
                    <SelectItem value="Documentary">Documentary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Budget Range */}
            <div className="space-y-2">
              <Label htmlFor="budget">Budget Range *</Label>
              <Select value={budgetRange} onValueChange={setBudgetRange} required>
                <SelectTrigger id="budget">
                  <SelectValue placeholder="Select budget range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="₹0-1 Crore">₹0-1 Crore</SelectItem>
                  <SelectItem value="₹1-2 Crore">₹1-2 Crore</SelectItem>
                  <SelectItem value="₹2-5 Crore">₹2-5 Crore</SelectItem>
                  <SelectItem value="₹5-10 Crore">₹5-10 Crore</SelectItem>
                  <SelectItem value="₹10-20 Crore">₹10-20 Crore</SelectItem>
                  <SelectItem value="₹20+ Crore">₹20+ Crore</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Script Status */}
            <div className="space-y-2">
              <Label htmlFor="scriptStatus">Script Status *</Label>
              <Select value={scriptStatus} onValueChange={(v) => setScriptStatus(v as ScriptStatus)} required>
                <SelectTrigger id="scriptStatus">
                  <SelectValue placeholder="Select script status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Concept">Concept</SelectItem>
                  <SelectItem value="Script Complete">Script Complete</SelectItem>
                  <SelectItem value="Pre-production">Pre-production</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Funding Required */}
            <div className="space-y-2">
              <Label htmlFor="funding">Funding Required (₹) *</Label>
              <Input
                id="funding"
                type="number"
                value={fundingRequired}
                onChange={(e) => setFundingRequired(e.target.value)}
                placeholder="Enter amount in rupees"
                required
              />
            </div>

            {/* Team Attached */}
            <div className="space-y-2">
              <Label>Team Attached *</Label>
              <RadioGroup value={teamAttached ? 'yes' : 'no'} onValueChange={(v) => setTeamAttached(v === 'yes')}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="team-yes" />
                  <Label htmlFor="team-yes" className="font-normal cursor-pointer">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="team-no" />
                  <Label htmlFor="team-no" className="font-normal cursor-pointer">No</Label>
                </div>
              </RadioGroup>
            </div>

            {/* Pitch Deck Upload */}
            <div className="space-y-2">
              <Label htmlFor="pitchDeck">Upload Pitch Deck</Label>
              <div className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary/50 transition-colors">
                <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground mb-2">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground">PDF, PPT, or PPTX (max 10MB)</p>
                <Input
                  id="pitchDeck"
                  type="file"
                  accept=".pdf,.ppt,.pptx"
                  className="hidden"
                  onChange={(e) => setHasPitchDeck(!!e.target.files?.length)}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => document.getElementById('pitchDeck')?.click()}
                >
                  Choose File
                </Button>
              </div>
            </div>

            {/* Readiness Score Preview */}
            <Card className="bg-muted/50">
              <CardHeader>
                <CardTitle className="text-lg">Readiness Score Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Current Score</span>
                    <span className="text-2xl font-bold">{readinessScore}%</span>
                  </div>
                  <Progress value={readinessScore} className="h-3" />
                  <p className="text-sm text-muted-foreground">
                    Complete all fields to maximize your project's visibility
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Submit Button */}
            <div className="flex gap-4">
              <Button type="button" variant="outline" onClick={onBack} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" disabled={createProject.isPending} className="flex-1">
                {createProject.isPending ? 'Creating...' : 'Create Project'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
