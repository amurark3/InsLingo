import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Users, GraduationCap, Plus, Bell } from 'lucide-react';
import { useUser } from '../../context/UserContext';
import { supabase } from '../../lib/supabase';
import { useTranslation } from 'react-i18next';

export default function TeacherDashboard() {
  const { dbUser } = useUser();
  const { t } = useTranslation();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadClassroom() {
      if (!dbUser || dbUser.role !== 'teacher') return;
      try {
        const { data: classroom } = await supabase
          .from('classrooms')
          .select('*')
          .eq('teacher_id', dbUser.id)
          .single();

        if (classroom) {
          const { data: studentsData } = await supabase
            .from('classroom_students')
            .select(`
              student_id,
              users ( name, xp, last_active_at )
            `)
            .eq('classroom_id', classroom.id);
            
          if (studentsData) {
             const formattedStudents = studentsData.map(s => ({
               name: s.users.name || "Student",
               progress: Math.min(100, (s.users.xp / 1000) * 100),
               score: s.users.xp > 0 ? 85 : 0,
               lastActive: new Date(s.users.last_active_at).toLocaleDateString()
             }));
             setStudents(formattedStudents);
          }
        }
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    }
    loadClassroom();
  }, [dbUser]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-primary">{t('dashboard.teacher_title')}</h2>
          <p className="text-muted-foreground mt-2">Manage your "Econ 101" classrooms and track student mastery.</p>
        </div>
        <div className="flex space-x-4">
          <Button variant="outline" size="icon"><Bell className="w-5 h-5" /></Button>
          <Button><Plus className="w-4 h-4 mr-2" /> Assign Module</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Class Stats */}
        <Card className="col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center text-lg"><Users className="w-5 h-5 mr-3" /> {t('dashboard.overview')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Students</p>
              <h3 className="text-3xl font-bold">{students.length}</h3>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground flex justify-between mb-2">
                <span>{t('dashboard.avg_completion')}</span>
                <span className="text-emerald-600">68%</span>
              </p>
              <Progress value={68} className="h-2" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground flex justify-between mb-2">
                <span>{t('dashboard.avg_score')}</span>
                <span className="text-blue-600">83%</span>
              </p>
              <Progress value={83} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Student Roster */}
        <Card className="col-span-1 md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center text-lg"><GraduationCap className="w-5 h-5 mr-3" /> {t('dashboard.roster')} (Recent)</CardTitle>
            <CardDescription>View individual progress on the assigned "Auto Insurance Basics" module.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {students.map((student, i) => (
                <div key={i} className="flex items-center justify-between group p-3 hover:bg-slate-50 dark:hover:bg-slate-900 rounded-lg transition-colors border border-transparent hover:border-border">
                  <div className="w-1/3">
                    <p className="font-bold">{student.name}</p>
                    <p className="text-xs text-muted-foreground">{student.lastActive}</p>
                  </div>
                  <div className="flex-1 px-4">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-muted-foreground">Completion</span>
                      <span className="text-xs font-semibold">{student.progress}%</span>
                    </div>
                    <Progress value={student.progress} className="h-2" />
                  </div>
                  <div className="w-1/6 text-right">
                    <div className={`inline-flex items-center justify-center px-2 py-1 rounded text-xs font-bold ${student.score > 85 ? 'bg-emerald-100 text-emerald-800' : student.score < 70 ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}`}>
                      {student.score}%
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="link" className="w-full">View All 24 Students</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
