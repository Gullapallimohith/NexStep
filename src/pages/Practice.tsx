import { Code2, Bug, Play, Clock } from 'lucide-react';
import { mockChallenges } from '../data/mockData';

export default function Practice() {
  return (
    <div className="space-y-8 pb-10">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold text-white tracking-tighter">Practice</h1>
        <p className="text-zinc-400 text-lg">Apply what you've learned through hands-on challenges.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockChallenges.map((challenge) => (
          <div key={challenge.id} className="card-base p-6 group cursor-pointer hover:border-primary/40">
            <div className="flex justify-between items-start mb-4">
              <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center border border-zinc-700 group-hover:bg-primary/10 group-hover:border-primary/30 transition-colors">
                {challenge.type === 'Debugging' ? (
                  <Bug className="w-6 h-6 text-zinc-400 group-hover:text-primary transition-colors" />
                ) : (
                  <Code2 className="w-6 h-6 text-zinc-400 group-hover:text-primary transition-colors" />
                )}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded border ${
                challenge.difficulty === 'Hard' ? 'bg-danger/10 text-danger border-danger/20' : 
                challenge.difficulty === 'Medium' ? 'bg-warning/10 text-warning border-warning/20' : 
                'bg-success/10 text-success border-success/20'
              }`}>
                {challenge.difficulty}
              </span>
            </div>
            
            <h3 className="font-bold text-lg text-white mb-2 group-hover:text-primary transition-colors">{challenge.title}</h3>
            <p className="text-sm text-zinc-400 mb-6">Type: {challenge.type} • Target: {challenge.skill}</p>
            
            <div className="flex items-center justify-between mt-auto">
              <span className="flex items-center gap-1.5 text-xs text-zinc-300 font-medium bg-zinc-800/80 px-3 py-1.5 rounded-lg border border-zinc-700/50">
                <Clock className="w-3.5 h-3.5 text-zinc-400" /> {challenge.time}
              </span>
              <button className="text-primary text-sm font-bold flex items-center gap-1.5 hover:text-primary-hover transition-colors">
                START <Play className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
