import { useState } from 'react';
import { GitBranch, Table2 } from 'lucide-react';
import MCDWorkshop from './MCDWorkshop';
import MLDWorkshop from './MLDWorkshop';

type WorkshopTab = 'mcd' | 'mld';

export default function ModelWorkshop() {
  const [tab, setTab] = useState<WorkshopTab>('mcd');
  return <div className="model-workshop-page">
    <div className="model-workshop-tabs" role="tablist" aria-label="Ateliers de modélisation">
      <button role="tab" aria-selected={tab === 'mcd'} className={tab === 'mcd' ? 'active' : ''} onClick={() => setTab('mcd')}><GitBranch size={16} /> Atelier MCD <small>Conceptuel</small></button>
      <button role="tab" aria-selected={tab === 'mld'} className={tab === 'mld' ? 'active' : ''} onClick={() => setTab('mld')}><Table2 size={16} /> Atelier MLD <small>Logique</small></button>
    </div>
    {tab === 'mcd' ? <MCDWorkshop /> : <MLDWorkshop />}
  </div>;
}
