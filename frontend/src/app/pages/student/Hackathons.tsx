import { useEffect, useState } from 'react';
import { DashboardLayout } from '../../layouts/DashboardLayout';
import { GlassCard } from '../../components/GlassCard';
import { Calendar, MapPin, Trophy, Users } from 'lucide-react';
import { Badge } from '../../components/ui/badge';
import { DashboardSkeleton } from '../../components/DashboardSkeleton';

interface Hackathon {
  id: number;
  title: string;
  description: string;
  date: string;
  registration_deadline: string | null;
  prize: string;
  max_participants: number | null;
  location: string;
}

export function Hackathons() {
  const [hackathons, setHackathons] = useState<Hackathon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const dummyHackathons: Hackathon[] = [
    {
      id: 1,
      title: "AI Innovation Challenge",
      description: "Build AI-powered solutions for real-world problems.",
      date: "2026-06-15",
      registration_deadline: "2026-06-10",
      prize: "₹50,000 + Internship",
      max_participants: 200,
      location: "Online",
    },
    {
      id: 2,
      title: "Web3 HackFest",
      description: "Create decentralized applications using blockchain.",
      date: "2026-07-05",
      registration_deadline: "2026-06-30",
      prize: "₹75,000",
      max_participants: 150,
      location: "Hyderabad",
    },
    {
      id: 3,
      title: "Smart India Hackathon",
      description: "Solve government and industry challenges.",
      date: "2026-08-01",
      registration_deadline: "2026-07-20",
      prize: "₹1,00,000",
      max_participants: 500,
      location: "Delhi",
    },
    {
      id: 4,
      title: "UI/UX Design Sprint",
      description: "Design intuitive and modern user interfaces.",
      date: "2026-05-25",
      registration_deadline: "2026-05-20",
      prize: "₹25,000",
      max_participants: 100,
      location: "Online",
    },
    {
      id: 5,
      title: "Cybersecurity Battle",
      description: "Test your skills in ethical hacking and security.",
      date: "2026-04-10",
      registration_deadline: "2026-04-05",
      prize: "₹60,000",
      max_participants: 120,
      location: "Bangalore",
    },
  ];

  setTimeout(() => {
    setHackathons(dummyHackathons);
    setLoading(false);
  }, 1000); 
}, []);

  return (
    <DashboardLayout
      role="student"
      userName=""
      userEmail=""
      pageTitle="Hackathons"
      pageSubtitle="Discover and participate in hackathons."
    >
      {loading && <DashboardSkeleton />}

      {!loading && hackathons.length === 0 && (
        <GlassCard className="p-12 text-center">
          <Trophy className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
          <p className="text-muted-foreground">
            No hackathons available right now. Check back soon!
          </p>
        </GlassCard>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        {hackathons.map((h) => {
          const isClosed =
            h.registration_deadline &&
            new Date(h.registration_deadline) < new Date();

          return (
            <GlassCard key={h.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-white" />
                </div>

                <Badge
                  className={
                    isClosed
                      ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                  }
                >
                  {isClosed ? "Closed" : "Open"}
                </Badge>
              </div>

              <h3 className="font-bold text-lg mb-2">{h.title}</h3>

              {h.description && (
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {h.description}
                </p>
              )}

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(h.date).toLocaleDateString()}
                </div>

                {h.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {h.location}
                  </div>
                )}

                {h.max_participants && (
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Max {h.max_participants} participants
                  </div>
                )}

                {h.prize && (
                  <div className="flex items-center gap-2 font-medium text-yellow-600">
                    <Trophy className="w-4 h-4" />
                    {h.prize}
                  </div>
                )}
              </div>

              {h.registration_deadline && (
                <p className="text-xs text-red-500 mt-3">
                  Registration closes:{" "}
                  {new Date(h.registration_deadline).toLocaleDateString()}
                </p>
              )}
            </GlassCard>
          );
        })}
      </div>
    </DashboardLayout>
  );
}