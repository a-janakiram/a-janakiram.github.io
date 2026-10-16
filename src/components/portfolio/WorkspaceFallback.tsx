import { Braces, Cloud, Database, Globe2 } from 'lucide-react';

export default function WorkspaceFallback() {
  return (
    <div className="workspace-scene" aria-hidden="true">
      <div className="workspace-connection connection-top"><span /><span /></div>
      <div className="workspace-window">
        <div className="workspace-titlebar"><span /><span /><span /><b>product.ts</b><Braces /></div>
        <div className="workspace-editor">
          <span className="code-line-number">01</span><span className="code-keyword">const</span><span className="code-name"> experience</span><span> = {'{'}</span>
          <span className="code-line-number">02</span><span className="code-indent" /><span className="code-name">interface</span><span>: </span><span className="code-value">thoughtful</span><span>,</span>
          <span className="code-line-number">03</span><span className="code-indent" /><span className="code-name">systems</span><span>: </span><span className="code-value">reliable</span><span>,</span>
          <span className="code-line-number">04</span><span className="code-indent" /><span className="code-name">purpose</span><span>: </span><span className="code-value">people</span>
          <span className="code-line-number">05</span><span>{'}'}</span><span className="code-cursor" />
        </div>
        <div className="workspace-status"><span className="small-dot" /> Built with intention <span>·</span> Ready to connect</div>
      </div>
      <div className="workspace-node node-browser"><Globe2 /><span>Interface</span></div>
      <div className="workspace-node node-cloud"><Cloud /><span>Services</span></div>
      <div className="workspace-node node-data"><Database /><span>Data</span></div>
      <div className="workspace-connection connection-bottom"><span /><span /></div>
      <div className="workspace-orbit orbit-one" /><div className="workspace-orbit orbit-two" />
    </div>
  );
}