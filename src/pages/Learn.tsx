import { PlayCircle, Clock, TrendingUp } from 'lucide-react';
import { mockCourses } from '../data/mockData';

export default function Learn() {
  return (
    <div className="space-y-8 pb-10">
      <div className="space-y-1">
        <h1 className="text-4xl font-bold text-white tracking-tighter">Learn</h1>
        <p className="text-zinc-400 text-lg">Build the knowledge you need to close your skill gaps.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.map((course) => (
          <div key={course.id} className="card-base overflow-hidden group cursor-pointer flex flex-col">
            <div className="relative h-48 overflow-hidden">
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10"></div>
              <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute top-4 left-4 z-20">
                <span className="bg-zinc-900/80 backdrop-blur-md text-xs font-bold px-2 py-1 rounded text-white border border-zinc-700/50">
                  {course.level}
                </span>
              </div>
              <div className="absolute inset-0 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.5)]">
                  <PlayCircle className="w-6 h-6 ml-0.5" />
                </div>
              </div>
            </div>
            
            <div className="p-5 flex-1 flex flex-col">
              <h3 className="font-bold text-lg text-white mb-1 group-hover:text-primary transition-colors">{course.title}</h3>
              <p className="text-sm text-zinc-400 mb-4">by {course.instructor}</p>
              
              <div className="mt-auto flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs text-zinc-300 font-medium bg-zinc-800/80 px-2 py-1 rounded-md border border-zinc-700/50">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" /> {course.time}
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-success bg-success/10 px-2 py-1 rounded-md border border-success/20">
                  <TrendingUp className="w-3.5 h-3.5" /> {course.skillImpact}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
