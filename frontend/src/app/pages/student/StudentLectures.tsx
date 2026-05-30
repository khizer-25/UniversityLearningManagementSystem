import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Play, Eye, Clock, BookOpen } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { Badge } from '../../components/ui/badge';

const lectures = [
  { 
    id: 1, 
    title: 'Introduction to Data Structures', 
    course: 'CS 101', 
    instructor: 'Dr. Sarah Johnson',
    duration: '45 mins',
    views: 120,
    uploaded: '2 days ago',
    thumbnail: 'https://images.unsplash.com/photo-1601686884354-325cff2bd3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjB2aWRlbyUyMGxlY3R1cmUlMjBlZHVjYXRpb258ZW58MXx8fHwxNzc1NjQzNTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    watched: true
  },
  { 
    id: 2, 
    title: 'Advanced Sorting Algorithms', 
    course: 'Advanced Programming', 
    instructor: 'Prof. Michael Chen',
    duration: '52 mins',
    views: 95,
    uploaded: '5 days ago',
    thumbnail: 'https://images.unsplash.com/photo-1649920442906-3c8ef428fb6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwY2xhc3Nyb29tJTIwdGVhY2hpbmd8ZW58MXx8fHwxNzc1NjMyMzI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    watched: false
  },
  { 
    id: 3, 
    title: 'Binary Trees and Traversals', 
    course: 'Data Structures', 
    instructor: 'Dr. Emily Davis',
    duration: '38 mins',
    views: 88,
    uploaded: '1 week ago',
    thumbnail: 'https://images.unsplash.com/photo-1758611971329-94fa9d6aa8a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwc3R1ZHlpbmclMjBsYXB0b3AlMjBmb2N1c2VkfGVufDF8fHx8MTc3NTU1MTAxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    watched: true
  },
  { 
    id: 4, 
    title: 'Object-Oriented Programming Basics', 
    course: 'CS 101', 
    instructor: 'Dr. Sarah Johnson',
    duration: '60 mins',
    views: 142,
    uploaded: '1 week ago',
    thumbnail: 'https://images.unsplash.com/photo-1488748809185-53ad203ca5cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwYXNzaWdubWVudCUyMG5vdGVib29rJTIwd3JpdGluZ3xlbnwxfHx8fDE3NzU2NDM2Njd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    watched: false
  },
  { 
    id: 5, 
    title: 'Graph Algorithms', 
    course: 'Data Structures', 
    instructor: 'Dr. Emily Davis',
    duration: '55 mins',
    views: 76,
    uploaded: '2 weeks ago',
    thumbnail: 'https://images.unsplash.com/photo-1601686884354-325cff2bd3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjB2aWRlbyUyMGxlY3R1cmUlMjBlZHVjYXRpb258ZW58MXx8fHwxNzc1NjQzNTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    watched: true
  },
  { 
    id: 6, 
    title: 'Dynamic Programming', 
    course: 'Advanced Programming', 
    instructor: 'Prof. Michael Chen',
    duration: '48 mins',
    views: 103,
    uploaded: '2 weeks ago',
    thumbnail: 'https://images.unsplash.com/photo-1649920442906-3c8ef428fb6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFjaGVyJTIwY2xhc3Nyb29tJTIwdGVhY2hpbmd8ZW58MXx8fHwxNzc1NjMyMzI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    watched: false
  },
];

export function StudentLectures() {
  return (
    <DashboardLayout
      role="student"
      userName="John Smith"
      userEmail="john.smith@student.com"
      pageTitle="Lectures"
      pageSubtitle="Watch course lectures and video content"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Total Lectures</p>
              <h3 className="text-3xl font-bold">{lectures.length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Watched</p>
              <h3 className="text-3xl font-bold">{lectures.filter(l => l.watched).length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <Eye className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
        
        <GlassCard className="p-6" gradient>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Watch Time</p>
              <h3 className="text-3xl font-bold">4.2h</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </GlassCard>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-6">
        <Button variant="outline" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-0">
          All Lectures
        </Button>
        <Button variant="outline">CS 101</Button>
        <Button variant="outline">Advanced Programming</Button>
        <Button variant="outline">Data Structures</Button>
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
              {lecture.watched && (
                <div className="absolute top-2 right-2">
                  <Badge className="bg-green-600 text-white border-0">
                    Watched
                  </Badge>
                </div>
              )}
            </div>
            
            <div className="p-4">
              <h3 className="font-semibold mb-2 line-clamp-2">{lecture.title}</h3>
              
              <div className="flex items-center gap-2 mb-3">
                <Badge variant="outline" className="text-xs">
                  {lecture.course}
                </Badge>
              </div>
              
              <p className="text-sm text-muted-foreground mb-3">{lecture.instructor}</p>
              
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Eye className="w-4 h-4" />
                  {lecture.views} views
                </span>
                <span>{lecture.uploaded}</span>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </DashboardLayout>
  );
}
