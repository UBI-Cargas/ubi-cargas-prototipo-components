import { Check, Copy } from 'lucide-react';
import { useState } from 'react';

export function Code({ code }: { code: string }) {
  const [ok, setOk] = useState(false);
  const parts = code.split(/(\/\/.*|'[^'\n]*'|"[^"\n]*"|<\/?[A-Z]\w*|\b(?:import|from|export|function|return|const|type)\b)/g);
  return (
    <div className="code">
      <button type="button" onClick={() => navigator.clipboard.writeText(code).then(() => { setOk(true); setTimeout(() => setOk(false), 1600); }, () => undefined)}>{ok ? <Check aria-hidden /> : <Copy aria-hidden />}{ok ? 'Copiado' : 'Copiar'}</button>
      <pre tabIndex={0} aria-label="Código">{parts.map((p, i) => i % 2 ? <span key={i} className={/^\/\//.test(p) ? 'c' : /^['"]/.test(p) ? 's' : p.startsWith('<') ? 't' : 'k'}>{p}</span> : p)}</pre>
    </div>
  );
}
