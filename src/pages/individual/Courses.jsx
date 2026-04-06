import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Car, GraduationCap, Home, Baby, Building2, Umbrella } from 'lucide-react';

const TRACKS = [
  { id: 'grad', title: 'Student / Recent Grad', icon: GraduationCap, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
  { id: 'gig', title: 'Gig Worker', icon: Car, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30' },
  { id: 'home', title: 'First-Time Homebuyer', icon: Home, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
  { id: 'parent', title: 'New Parent', icon: Baby, color: 'text-rose-500', bg: 'bg-rose-100 dark:bg-rose-900/30' },
  { id: 'worker', title: 'Service / Hourly Worker', icon: Briefcase, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
  { id: 'biz', title: 'Small Business Owner', icon: Building2, color: 'text-indigo-500', bg: 'bg-indigo-100 dark:bg-indigo-900/30' },
  { id: 'retiree', title: 'Retirement Planning', icon: Umbrella, color: 'text-teal-500', bg: 'bg-teal-100 dark:bg-teal-900/30' },
];

export default function Courses() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Career Tracks</h2>
          <p className="text-muted-foreground mt-2">Customized financial literacy paths based on your life situation.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TRACKS.map((track, i) => {
          const Icon = track.icon;
          return (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="h-full flex flex-col hover:border-primary transition-all duration-300">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${track.bg} ${track.color}`}>
                    <Icon strokeWidth={2} className="w-6 h-6" />
                  </div>
                  <CardTitle>{track.title}</CardTitle>
                  <CardDescription>Curated lessons including liability, health, and emergency funds for your specific needs.</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto pt-4">
                  <Button variant="outline" className="w-full justify-between group" asChild>
                    <Link to={`/lesson?track=${track.id}`}>
                      Start Track
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
