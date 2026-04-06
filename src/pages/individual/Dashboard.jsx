import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Flame, Trophy, Play, Settings } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

export default function Dashboard() {
  const { t } = useTranslation();
  const { dbUser, isLoading } = useUser();

  // If loading or fallback (e.g. not logged in)
  const userStats = dbUser ? {
    streak: dbUser.streak || 0,
    xp: dbUser.xp || 0,
    level: Math.floor((dbUser.xp || 0) / 1000) + 1,
    nextLevelXp: (Math.floor((dbUser.xp || 0) / 1000) + 1) * 1000,
  } : {
    streak: 0,
    xp: 0,
    level: 1,
    nextLevelXp: 1000,
  };

  const currentCourses = [
    { id: 'auto', title: 'Auto Insurance Basics', progress: 65, icon: '🚗', color: 'bg-indigo-100 text-indigo-700' },
    { id: 'renter', title: 'Renters Coverages', progress: 20, icon: '🏠', color: 'bg-emerald-100 text-emerald-700' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Top Stats Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Streak */}
        <Card className="border-2 border-amber-200 bg-amber-50 dark:bg-amber-950/20">
          <CardContent className="p-6 flex items-center space-x-4">
            <div className="rounded-full bg-amber-100 p-3">
              <Flame className="w-8 h-8 text-amber-500" />
            </div>
            <div>
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wider">{t('dashboard.streak')}</p>
              <h2 className="text-3xl font-bold text-amber-600 dark:text-amber-500">{userStats.streak}</h2>
            </div>
          </CardContent>
        </Card>

        {/* XP */}
        <Card className="md:col-span-2">
          <CardContent className="p-6">
            <div className="flex justify-between items-end mb-2">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{t('dashboard.xp')} • Level {userStats.level}</p>
                <h2 className="text-3xl font-bold">{userStats.xp} <span className="text-lg text-muted-foreground font-normal">/ {userStats.nextLevelXp}</span></h2>
              </div>
              <Trophy className="w-8 h-8 text-primary opacity-50" />
            </div>
            <Progress value={(userStats.xp / userStats.nextLevelXp) * 100} className="h-3" />
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Learning Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-bold tracking-tight">Your Courses</h3>
            <Button variant="ghost" asChild><Link to="/courses">View All</Link></Button>
          </div>

          <div className="space-y-4">
            {currentCourses.map((course, idx) => (
              <motion.div 
                key={course.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="hover:border-primary transition-colors cursor-pointer group">
                  <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex items-center space-x-4 flex-1">
                      <div className={`w-16 h-16 rounded-2xl ${course.color} flex items-center justify-center text-3xl shadow-sm`}>
                        {course.icon}
                      </div>
                      <div className="flex-1 pr-8">
                        <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{course.title}</h4>
                        <div className="flex items-center space-x-3">
                          <Progress value={course.progress} className="h-2 flex-1" />
                          <span className="text-sm font-medium text-muted-foreground w-10 text-right">{course.progress}%</span>
                        </div>
                      </div>
                    </div>
                    <Button size="icon" className="group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <h3 className="text-2xl font-bold tracking-tight">Games & Drills</h3>
          
          <Card className="bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-950/30 dark:to-background border-indigo-100">
            <CardHeader>
              <CardTitle className="text-lg text-indigo-700 dark:text-indigo-400">🟩 InsWordle</CardTitle>
              <CardDescription>Guess today's insurance term!</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" asChild><Link to="/games/wordle">Play Daily</Link></Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-lime-50 to-white dark:from-lime-950/30 dark:to-background border-lime-100">
            <CardHeader>
              <CardTitle className="text-lg text-lime-700 dark:text-lime-400">🌾 WealthFarm</CardTitle>
              <CardDescription>Can your farm survive random life events?</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full bg-lime-600 hover:bg-lime-700 text-white" asChild><Link to="/games/wealthfarm">Enter Simulation</Link></Button>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
