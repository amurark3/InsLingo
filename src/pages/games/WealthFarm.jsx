import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CloudRainWind, CarFront, HeartPulse, Building2, Coins, ShieldAlert, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useUser } from '../../context/UserContext';

const RANDOM_EVENTS = [
  {
    id: 'storm',
    title: 'Severe Thunderstorm',
    desc: 'A massive storm hit your city. A tree branch crashed through your living room window.',
    icon: CloudRainWind,
    cost: 4500,
    coveragesNeeded: ['renter', 'homeowner']
  },
  {
    id: 'fender',
    title: 'Fender Bender',
    desc: 'You rear-ended someone at a stoplight because you were checking your phone.',
    icon: CarFront,
    cost: 3200,
    coveragesNeeded: ['auto']
  },
  {
    id: 'medical',
    title: 'ER Visit',
    desc: 'You broke your wrist playing pickup basketball and needed x-rays and a cast.',
    icon: HeartPulse,
    cost: 6500,
    coveragesNeeded: ['health']
  }
];

export default function WealthFarm() {
  const { addXP } = useUser();
  const [turn, setTurn] = useState(1);
  const [budget, setBudget] = useState(10000); // Starting cash
  const [coverages, setCoverages] = useState([]); // Array of strings e.g., 'auto', 'health'
  const [currentEvent, setCurrentEvent] = useState(null);
  const [eventLog, setEventLog] = useState([]);

  // Mock checking if active
  const hasCoverage = (plan) => coverages.includes(plan);

  const toggleCoverage = (plan, cost) => {
    if (hasCoverage(plan)) {
      setCoverages(prev => prev.filter(c => c !== plan));
      setBudget(b => b + cost); // Refund
    } else {
      if (budget >= cost) {
        setCoverages(prev => [...prev, plan]);
        setBudget(b => b - cost); // Pay premium
      } else {
        alert("Not enough budget to buy this coverage!");
      }
    }
  };

  const advanceTurn = () => {
    if (turn >= 12) {
      alert("Year ended! You survived. Final Budget: $" + budget);
      // Give XP proportionally to money surviving
      if (budget > 0) addXP(Math.floor(budget / 10)); 
      return;
    }

    setTurn(t => t + 1);
    
    // 30% chance of a random event occurring each month
    if (Math.random() < 0.3) {
      const e = RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)];
      setCurrentEvent(e);
    } else {
      // Income received
      setBudget(b => b + 2500); 
    }
  };

  const handleEvent = () => {
    // Check if the user has at least one of the needed coverages
    const covered = currentEvent.coveragesNeeded.some(c => hasCoverage(c));
    let netCost = 0;
    
    if (covered) {
      netCost = 500; // Deductible
      setEventLog(prev => [{ msg: `Covered! Paid $500 deductible instead of $${currentEvent.cost}`, type: 'success' }, ...prev]);
    } else {
      netCost = currentEvent.cost;
      setEventLog(prev => [{ msg: `Ouch! Uninsured. Paid $${currentEvent.cost} out of pocket.`, type: 'destructive' }, ...prev]);
    }
    
    setBudget(b => b - netCost);
    setCurrentEvent(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pt-4 animate-in fade-in duration-500">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">🌾 WealthFarm Simulation</h2>
          <p className="text-muted-foreground mt-1">Manage your budget and coverages for 12 months.</p>
        </div>
        <Button variant="outline" asChild><Link to="/dashboard"><ArrowLeft className="h-4 w-4 mr-2" /> Back</Link></Button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Play Area */}
        <div className="col-span-2 space-y-6">

          {/* Top Bar Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200">
              <CardContent className="p-4 flex items-center space-x-3">
                <Coins className="h-8 w-8 text-emerald-600" />
                <div>
                  <p className="text-sm font-medium text-emerald-700">Bank Balance</p>
                  <p className="text-2xl font-bold text-emerald-800">${budget}</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-slate-50 dark:bg-slate-900 border-slate-200">
              <CardContent className="p-4">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-sm font-medium text-muted-foreground">Month {turn} / 12</p>
                </div>
                <Progress value={(turn / 12) * 100} className="h-2" />
              </CardContent>
            </Card>
          </div>

          {/* Board Area */}
          <AnimatePresence mode="popLayout">
            {currentEvent ? (
              <motion.div
                key="event"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Card className="border-rose-300 bg-rose-50 dark:bg-rose-950/30">
                  <CardHeader>
                    <div className="flex items-center space-x-3 text-rose-600">
                      <currentEvent.icon className="h-10 w-10" />
                      <CardTitle className="text-2xl">Life Event: {currentEvent.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-lg">{currentEvent.desc}</p>
                    <div className="p-4 rounded-xl bg-white dark:bg-background border flex justify-between items-center">
                      <span className="font-bold">Total Bill:</span>
                      <span className="text-xl font-bold text-rose-500">${currentEvent.cost}</span>
                    </div>
                    <Button className="w-full bg-rose-600 hover:bg-rose-700 text-lg py-6" onClick={handleEvent}>
                      Process Claim
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="action"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl bg-slate-50 dark:bg-slate-900/50"
              >
                <ShieldAlert className="h-16 w-16 text-muted-foreground opacity-20 mb-4" />
                <h3 className="text-xl font-semibold mb-2">Months are quiet... for now.</h3>
                <p className="text-muted-foreground mb-6">Review your coverages before proceeding.</p>
                <Button size="lg" className="w-64" onClick={advanceTurn}>
                  End Month (+ $2500 Income)
                </Button>
              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Insurance Policies</CardTitle>
              <CardDescription>Buy or cancel premiums</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { id: 'auto', name: 'Auto Platinium', premium: 150, icon: '🚗' },
                { id: 'health', name: 'Health Basic', premium: 300, icon: '🏥' },
                { id: 'renter', name: 'Renters Policy', premium: 50, icon: '🏢' },
              ].map(policy => {
                const isActive = hasCoverage(policy.id);
                return (
                  <div key={policy.id} className={`flex items-center justify-between p-3 rounded-lg border ${isActive ? 'bg-primary/5 border-primary/30' : 'bg-background'}`}>
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{policy.icon}</span>
                      <div>
                        <p className="font-medium leading-none">{policy.name}</p>
                        <p className="text-xs text-muted-foreground mt-1">${policy.premium} / mo</p>
                      </div>
                    </div>
                    <Button 
                      variant={isActive ? "destructive" : "secondary"} 
                      size="sm"
                      onClick={() => toggleCoverage(policy.id, policy.premium)}
                      disabled={currentEvent !== null} // Lock while event is active
                    >
                      {isActive ? 'Cancel' : 'Buy'}
                    </Button>
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Activity Log</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                {eventLog.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No events yet.</p>
                ) : (
                  eventLog.map((log, i) => (
                    <div key={i} className={`p-2 rounded text-xs ${log.type === 'success' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}`}>
                      {log.msg}
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

      </div>
    </div>
  );
}
