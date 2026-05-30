import { useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Upload, Video, Play, Eye, Trash2, Clock } from 'lucide-react';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import { toast } from 'sonner';

const lectures = [
  { 
    id: 1, 
    title: 'Introduction to Data Structures', 
    course: 'CS 101', 
    duration: '45 mins',
    views: 120,
    uploaded: '2 days ago',
    thumbnail: 'https://images.unsplash.com/photo-1601686884354-325cff2bd3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjB2aWRlbyUyMGxlY3R1cmUlMjBlZHVjYXRpb258ZW58MXx8fHwxNzc1NjQzNTQwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: 2, 
    title: 'Advanced Sorting Algorithms', 
    course: 'Advanced Programming', 
    duration: '52 mins',
    views: 95,
    uploaded: '5 days ago',
    thumbnail: 'https://images.unsplash.com/photo-1649920442906-3c8ef428fb6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwY2xhc3Nyb29tJTIwdGVhY2hpbmd8ZW58MXx8fHwxNzc1NjMyMzI5fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  { 
    id: 3, 
    title: 'Binary Trees and Traversals', 
    course: 'Data Structures', 
    duration: '38 mins',
    views: 88,
    uploaded: '1 week ago',
    thumbnail: 'https://images.unsplash.com/photo-1601686884354-325cff2bd3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjB2aWRlbyUyMGxlY3R1cmUlMjBlZHVjYXRpb258ZW58MXx8fHwxNzc1NjQzNTQwfDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
];

export function TeacherLectures() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleUpload = () => {
    toast.success('Lecture uploaded successfully!');
    setIsDialogOpen(false);
  };

  return (
    <DashboardLayout
      role="teacher"
      userName="Dr. Sarah Johnson"
      userEmail="sarah.johnson@unilearn.com"
      pageTitle="Lectures"
      pageSubtitle="Manage video lectures and course content"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Lectures</p>
              <h3 className="text-3xl font-bold">45</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Views</p>
              <h3 className="text-3xl font-bold">4,892</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Eye className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Avg Watch Time</p>
              <h3 className="text-3xl font-bold">38m</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Upload Lecture Dialog */}
      <div className="mb-6">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white">
              <Upload className="w-4 h-4 mr-2" />
              Upload New Lecture
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload New Lecture</DialogTitle>
              <DialogDescription>Upload a video lecture for your students</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Lecture Title</Label>
                <Input placeholder="e.g., Introduction to Algorithms" />
              </div>
              
              <div className="space-y-2">
                <Label>Course</Label>
                <Input placeholder="Select course..." />
              </div>
              
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Enter lecture description..." rows={3} />
              </div>
              
              <div className="space-y-2">
                <Label>Video File</Label>
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-xl p-8 text-center hover:border-indigo-500 transition-colors cursor-pointer">
                  <Video className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground mt-1">MP4, AVI, or MOV (Max 500MB)</p>
                </div>
              </div>
              
              <div className="flex justify-end gap-3 pt-4">
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleUpload} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                  Upload Lecture
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Lectures Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lectures.map((lecture) => (
          <GlassCard key={lecture.id} className="overflow-hidden" hover>
            <div className="relative aspect-video">
              <ImageWithFallback
                src={lecture.thumbnail}
                alt={lecture.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                <Button size="lg" className="rounded-full w-16 h-16 bg-white/90 hover:bg-white text-indigo-600">
                  <Play className="w-8 h-8 ml-1" />
                </Button>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
                {lecture.duration}
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="font-semibold mb-2 line-clamp-2">{lecture.title}</h3>
              <p className="text-sm text-muted-foreground mb-3">{lecture.course}</p>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {lecture.views} views
                </span>
                <span>{lecture.uploaded}</span>
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="w-4 h-4 mr-2" />
                  View
                </Button>
                <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </DashboardLayout>
  );
}
