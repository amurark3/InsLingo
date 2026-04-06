import { useTranslation } from 'react-i18next';
import { useAuth0 } from '@auth0/auth0-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, GraduationCap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Landing() {
  const { t } = useTranslation();
  const { loginWithRedirect } = useAuth0();

  return (
    <div className="flex flex-col items-center justify-center space-y-16 py-12 text-center">
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl space-y-8"
      >
        <div className="inline-block rounded-full bg-accent px-3 py-1 text-sm text-accent-foreground font-medium mb-4">
          GDSC Hackathon — State Farm Financial Wellness
        </div>
        
        <motion.div 
          className="flex justify-center flex-col items-center mb-6"
          initial={{ scale: 0.8, opacity: 0, rotate: -10 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.6, delay: 0.1, type: "spring", bounce: 0.5 }}
        >
          <img src="/logo.png" alt="InsLingo Mascot" className="w-32 h-32 md:w-40 md:h-40 rounded-3xl shadow-lg shadow-indigo-500/20 border border-primary/20" />
        </motion.div>
        
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl text-foreground">
          {t('welcome')}
        </h1>
        
        <p className="text-xl text-muted-foreground">
          {t('tagline')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button size="lg" className="w-full sm:w-auto text-lg px-8" onClick={() => loginWithRedirect()}>
            Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8" asChild>
            <Link to="/dashboard">Try Demo Mode</Link>
          </Button>
        </div>
      </motion.section>

      {/* Feature/Persona Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl"
      >
        <Card className="flex flex-col items-center text-center p-6 border-2 hover:border-primary transition-colors cursor-default">
          <CardHeader>
            <div className="mb-4 rounded-full bg-primary/10 p-4">
              <Users className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">{t('roles.individual')}</CardTitle>
            <CardDescription className="text-base mt-2">
              Learn at your own pace. Discover how auto, health, and life insurance work through interactive games like InsWordle and WealthFarm.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="flex flex-col items-center text-center p-6 border-2 hover:border-primary transition-colors cursor-default">
          <CardHeader>
            <div className="mb-4 rounded-full bg-primary/10 p-4">
              <GraduationCap className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">{t('roles.teacher')}</CardTitle>
            <CardDescription className="text-base mt-2">
              Bring financial literacy to your classroom. Assign interactive curriculum to your students and track class mastery in real-time.
            </CardDescription>
          </CardHeader>
        </Card>
      </motion.section>

    </div>
  );
}
