import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BookOpen, CalendarClock, Trophy, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';
import { useTranslation } from 'react-i18next';

export default function StudentDashboard() {
  const { dbUser } = useUser();
  const { t } = useTranslation();
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    async function loadAssignments() {
      if (!dbUser) return;
      try {
        // Find which classroom this student is in
        const { data: classroomLink } = await supabase
          .from('classroom_students')
          .select('classroom_id')
          .eq('student_id', dbUser.id)
          .single();

        if (classroomLink) {
          // Fetch assignments for this classroom
          const { data: assignmentsData } = await supabase
            .from('assignments')
            .select('*')
            .eq('classroom_id', classroomLink.classroom_id);
            
          if (assignmentsData) {
             const formattedAssignments = assignmentsData.map(a => ({
               title: a.module_id === 'auto-basics' ? 'Auto Insurance Basics' : 'WealthFarm Trial',
               due: new Date(a.due_date || (Date.now() + 86400000)).toLocaleDateString(),
               progress: 0, // Fallback, normally would fetch from `progress` table
               type: a.item_type === 'game' ? 'Game' : 'Module'
             }));
             setAssignments(formattedAssignments);
          }
        }
      } catch (err) {
        console.error(err);
      }
    }
    loadAssignments();
  }, [dbUser]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full mb-2">Classroom: Econ 101 - Period 3</div>
          <h2 className="text-3xl font-bold tracking-tight">{t('dashboard.student_title')}</h2>
          <p className="text-muted-foreground mt-1">Complete your assigned modules to earn class XP.</p>
        </div>
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="p-4 flex flex-col items-center justify-center min-w-[120px]">
            <Trophy className="w-6 h-6 mb-1 text-yellow-300" />
            <span className="text-2xl font-bold text-yellow-300">{dbUser?.xp || 0} <span className="text-sm font-medium text-primary-foreground">{t('dashboard.xp')}</span></span>
            <span className="text-xs">{t('dashboard.class_rank')}: 4th</span>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Assignments List */}
        <Card className="col-span-1 md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center text-lg"><CalendarClock className="w-5 h-5 mr-3" /> {t('dashboard.assignments')}</CardTitle>
            <CardDescription>Stay on top of your due dates. Unfinished work impacts your XP streak.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            
            {assignments.map((task, i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-border bg-slate-50 dark:bg-slate-900/50">
                <div className="flex items-start space-x-4 mb-4 sm:mb-0">
                  <div className={`p-3 rounded-lg ${task.progress === 100 ? 'bg-emerald-100 text-emerald-600' : 'bg-primary/10 text-primary'}`}>
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{task.title}</h4>
                    <p className="text-sm text-muted-foreground font-medium">Due: <span className={task.due === 'Tomorrow' ? 'text-rose-500' : ''}>{task.due}</span> • {task.type}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 sm:w-1/3 justify-end">
                  {task.progress === 100 ? (
                    <span className="text-emerald-500 font-bold whitespace-nowrap">Completed ✓</span>
                  ) : (
                    <>
                      <div className="w-full max-w-[120px] hidden sm:block">
                        <div className="flex justify-between text-xs mb-1 font-medium">
                          <span>{task.progress}%</span>
                        </div>
                        <Progress value={task.progress} className="h-2" />
                      </div>
                      <Button asChild>
                        <Link to={task.type === 'Game' ? '/games/wealthfarm' : '/lesson'} className="whitespace-nowrap">
                          {task.progress > 0 ? 'Continue' : 'Start'} <Play className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </>
                  )}
                </div>
              </div>
            ))}

          </CardContent>
        </Card>

      </div>
    </div>
  );
}
