import { Activity, BookOpen, Dumbbell, Home, Microscope, NotebookPen } from 'lucide-react';

export type Page = 'home' | 'math' | 'svt' | 'stats' | 'toolkit' | 'library';

const items: { id: Page; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Locker Room', icon: Home },
  { id: 'math', label: 'Math Training', icon: Dumbbell },
  { id: 'svt', label: 'SVT Training', icon: Microscope },
  { id: 'stats', label: 'My Stats', icon: Activity },
  { id: 'toolkit', label: 'Game Day Toolkit', icon: NotebookPen },
  { id: 'library', label: 'Academy', icon: BookOpen },
];

export default function Sidebar({ page, onNavigate }: { page: Page; onNavigate: (p: Page) => void }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-ball">BA</div><div><b>BREVET ARENA</b><small>SEASON 2027</small></div></div>
    <div className="nav-label">YOUR TRAINING</div>
    {items.map(item => {
      const Icon = item.icon;
      return <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} onClick={() => onNavigate(item.id)}>
        <Icon size={18}/><span>{item.label}</span>
      </button>;
    })}
    
  </aside>;
}
