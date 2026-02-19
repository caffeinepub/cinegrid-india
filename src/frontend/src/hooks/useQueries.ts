import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { toast } from 'sonner';

// Mock data types
export type UserRole = 'Creator' | 'Producer' | 'Investor' | 'Technician';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  location: string;
  bio: string;
  experience: string;
  portfolioLink: string;
  isVerified: boolean;
  createdAt: number;
}

export type ScriptStatus = 'Concept' | 'Script Complete' | 'Pre-production';

export interface Project {
  id: string;
  creatorId: string;
  title: string;
  logline: string;
  language: string;
  genre: string;
  budgetRange: string;
  scriptStatus: ScriptStatus;
  fundingRequired: number;
  teamAttached: boolean;
  hasPitchDeck: boolean;
  readinessScore: number;
  isFeatured: boolean;
  createdAt: number;
}

export interface Interest {
  id: string;
  projectId: string;
  userId: string;
  createdAt: number;
}

export interface ChatThread {
  id: string;
  projectId: string;
  creatorId: string;
  interestedUserId: string;
  messages: ChatMessage[];
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: number;
}

// Mock data storage
const mockUsers: User[] = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    role: 'Creator',
    location: 'Mumbai, Maharashtra',
    bio: 'Award-winning filmmaker with 10+ years of experience in Indian cinema',
    experience: '10+ years',
    portfolioLink: 'https://example.com/rajesh',
    isVerified: true,
    createdAt: Date.now() - 86400000 * 30,
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'Producer',
    location: 'Delhi, NCR',
    bio: 'Independent producer focused on regional cinema and new voices',
    experience: '8 years',
    portfolioLink: 'https://example.com/priya',
    isVerified: true,
    createdAt: Date.now() - 86400000 * 20,
  },
  {
    id: '3',
    name: 'Amit Patel',
    role: 'Investor',
    location: 'Bangalore, Karnataka',
    bio: 'Angel investor specializing in content-driven cinema',
    experience: '5 years',
    portfolioLink: 'https://example.com/amit',
    isVerified: false,
    createdAt: Date.now() - 86400000 * 15,
  },
];

const mockProjects: Project[] = [
  {
    id: '1',
    creatorId: '1',
    title: 'Monsoon Dreams',
    logline: 'A heartwarming tale of a young musician who returns to his village during monsoon season to reconnect with his roots and discovers an ancient musical tradition that changes his life forever.',
    language: 'Hindi',
    genre: 'Drama',
    budgetRange: '₹2-5 Crore',
    scriptStatus: 'Script Complete',
    fundingRequired: 35000000,
    teamAttached: true,
    hasPitchDeck: true,
    readinessScore: 100,
    isFeatured: true,
    createdAt: Date.now() - 86400000 * 5,
  },
  {
    id: '2',
    creatorId: '1',
    title: 'Silicon Valley Dreams',
    logline: 'A tech thriller following three engineers who uncover a massive data breach conspiracy in Bangalore\'s startup ecosystem.',
    language: 'English',
    genre: 'Thriller',
    budgetRange: '₹5-10 Crore',
    scriptStatus: 'Pre-production',
    fundingRequired: 70000000,
    teamAttached: true,
    hasPitchDeck: false,
    readinessScore: 75,
    isFeatured: false,
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: '3',
    creatorId: '1',
    title: 'The Last Kathakali',
    logline: 'An aging Kathakali master struggles to preserve his art form while training a rebellious young student who challenges traditional methods.',
    language: 'Malayalam',
    genre: 'Drama',
    budgetRange: '₹1-2 Crore',
    scriptStatus: 'Concept',
    fundingRequired: 15000000,
    teamAttached: false,
    hasPitchDeck: true,
    readinessScore: 50,
    isFeatured: false,
    createdAt: Date.now() - 86400000 * 7,
  },
];

const mockInterests: Interest[] = [];
const mockChats: ChatThread[] = [];

// Calculate readiness score
export function calculateReadinessScore(project: Partial<Project>): number {
  let score = 0;
  if (project.scriptStatus === 'Script Complete') score += 25;
  if (project.teamAttached) score += 25;
  if (project.fundingRequired && project.fundingRequired > 0) score += 25;
  if (project.hasPitchDeck) score += 25;
  return score;
}

// Users
export function useGetAllUsers() {
  const { actor, isFetching } = useActor();

  return useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      return mockUsers;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetUser(userId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<User | null>({
    queryKey: ['user', userId],
    queryFn: async () => {
      return mockUsers.find(u => u.id === userId) || null;
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (userData: Omit<User, 'id' | 'createdAt' | 'isVerified'>) => {
      const newUser: User = {
        ...userData,
        id: String(mockUsers.length + 1),
        isVerified: false,
        createdAt: Date.now(),
      };
      mockUsers.push(newUser);
      return newUser;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('Profile created successfully');
    },
    onError: () => {
      toast.error('Failed to create profile');
    },
  });
}

export function useToggleVerification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, verified }: { userId: string; verified: boolean }) => {
      const user = mockUsers.find(u => u.id === userId);
      if (user) {
        user.isVerified = verified;
      }
      return user;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      toast.success('Verification status updated');
    },
    onError: () => {
      toast.error('Failed to update verification');
    },
  });
}

// Projects
export function useGetAllProjects() {
  const { actor, isFetching } = useActor();

  return useQuery<Project[]>({
    queryKey: ['projects'],
    queryFn: async () => {
      return mockProjects;
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetProject(projectId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Project | null>({
    queryKey: ['project', projectId],
    queryFn: async () => {
      return mockProjects.find(p => p.id === projectId) || null;
    },
    enabled: !!actor && !isFetching && !!projectId,
  });
}

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (projectData: Omit<Project, 'id' | 'createdAt' | 'readinessScore' | 'isFeatured'>) => {
      const readinessScore = calculateReadinessScore(projectData);
      const newProject: Project = {
        ...projectData,
        id: String(mockProjects.length + 1),
        readinessScore,
        isFeatured: false,
        createdAt: Date.now(),
      };
      mockProjects.push(newProject);
      return newProject;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project created successfully');
    },
    onError: () => {
      toast.error('Failed to create project');
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (projectId: string) => {
      const index = mockProjects.findIndex(p => p.id === projectId);
      if (index > -1) {
        mockProjects.splice(index, 1);
      }
      return projectId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      toast.success('Project removed');
    },
    onError: () => {
      toast.error('Failed to remove project');
    },
  });
}

// Interests
export function useExpressInterest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, userId }: { projectId: string; userId: string }) => {
      const newInterest: Interest = {
        id: String(mockInterests.length + 1),
        projectId,
        userId,
        createdAt: Date.now(),
      };
      mockInterests.push(newInterest);

      // Create chat thread
      const project = mockProjects.find(p => p.id === projectId);
      if (project) {
        const newChat: ChatThread = {
          id: String(mockChats.length + 1),
          projectId,
          creatorId: project.creatorId,
          interestedUserId: userId,
          messages: [],
          createdAt: Date.now(),
        };
        mockChats.push(newChat);
      }

      return newInterest;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['interests'] });
      queryClient.invalidateQueries({ queryKey: ['chats'] });
      toast.success('Interest expressed! Chat thread created.');
    },
    onError: () => {
      toast.error('Failed to express interest');
    },
  });
}

// Chats
export function useGetUserChats(userId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<ChatThread[]>({
    queryKey: ['chats', userId],
    queryFn: async () => {
      return mockChats.filter(c => c.creatorId === userId || c.interestedUserId === userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useGetChat(chatId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<ChatThread | null>({
    queryKey: ['chat', chatId],
    queryFn: async () => {
      return mockChats.find(c => c.id === chatId) || null;
    },
    enabled: !!actor && !isFetching && !!chatId,
  });
}

export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ chatId, senderId, content }: { chatId: string; senderId: string; content: string }) => {
      const chat = mockChats.find(c => c.id === chatId);
      if (chat) {
        const newMessage: ChatMessage = {
          id: String(chat.messages.length + 1),
          senderId,
          content,
          timestamp: Date.now(),
        };
        chat.messages.push(newMessage);
        return newMessage;
      }
      throw new Error('Chat not found');
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['chat', variables.chatId] });
    },
    onError: () => {
      toast.error('Failed to send message');
    },
  });
}
