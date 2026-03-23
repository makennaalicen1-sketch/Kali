import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, ShieldAlert, Globe, Wifi, Search, 
  Terminal as TerminalIcon, Play, SquareTerminal, 
  Cpu, HardDrive, Shield, AlertTriangle
} from 'lucide-react';

type Tool = {
  id: string;
  name: string;
  description: string;
  command: string;
};

type Category = {
  id: string;
  name: string;
  icon: React.ElementType;
  tools: Tool[];
};

const CATEGORIES: Category[] = [
  {
    id: 'network',
    name: 'Network Analysis',
    icon: Activity,
    tools: [
      { id: 'nmap', name: 'Nmap', description: 'Network exploration tool and security / port scanner', command: 'nmap -sS -O target_ip' },
      { id: 'wireshark', name: 'Wireshark', description: 'Network protocol analyzer', command: 'wireshark &' },
      { id: 'tcpdump', name: 'Tcpdump', description: 'Command-line packet analyzer', command: 'tcpdump -i eth0' },
      { id: 'netdiscover', name: 'Netdiscover', description: 'Active/passive ARP reconnaissance tool', command: 'netdiscover -r 192.168.1.0/24' },
    ]
  },
  {
    id: 'vuln',
    name: 'Vulnerability Assessment',
    icon: ShieldAlert,
    tools: [
      { id: 'openvas', name: 'OpenVAS', description: 'Full-featured vulnerability scanner', command: 'openvas-start' },
      { id: 'nikto', name: 'Nikto', description: 'Web server scanner', command: 'nikto -h http://target.com' },
      { id: 'searchsploit', name: 'SearchSploit', description: 'Command line search tool for Exploit-DB', command: 'searchsploit apache 2.4' },
    ]
  },
  {
    id: 'web',
    name: 'Web App Testing',
    icon: Globe,
    tools: [
      { id: 'burp', name: 'Burp Suite', description: 'Web vulnerability scanner and proxy', command: 'burpsuite' },
      { id: 'sqlmap', name: 'SQLmap', description: 'Automatic SQL injection and database takeover tool', command: 'sqlmap -u "http://target.com/page?id=1" --dbs' },
      { id: 'dirb', name: 'DIRB', description: 'Web content scanner', command: 'dirb http://target.com' },
      { id: 'wpscan', name: 'WPScan', description: 'WordPress vulnerability scanner', command: 'wpscan --url http://target.com' },
    ]
  },
  {
    id: 'wireless',
    name: 'Wireless Attacks',
    icon: Wifi,
    tools: [
      { id: 'aircrack', name: 'Aircrack-ng', description: '802.11 WEP and WPA-PSK keys cracking program', command: 'aircrack-ng capture.cap' },
      { id: 'reaver', name: 'Reaver', description: 'Brute force attack against Wifi Protected Setup', command: 'reaver -i wlan0mon -b 00:11:22:33:44:55' },
      { id: 'wifite', name: 'Wifite', description: 'Automated wireless attack tool', command: 'wifite --kill' },
    ]
  },
  {
    id: 'forensics',
    name: 'Forensics',
    icon: Search,
    tools: [
      { id: 'autopsy', name: 'Autopsy', description: 'Digital forensics platform', command: 'autopsy' },
      { id: 'binwalk', name: 'Binwalk', description: 'Firmware analysis tool', command: 'binwalk -e firmware.bin' },
      { id: 'volatility', name: 'Volatility', description: 'Advanced memory forensics framework', command: 'volatility -f memdump.raw imageinfo' },
    ]
  }
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<string>(CATEGORIES[0].id);
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    'NetHunter Web UI Simulator initialized.',
    'Type "help" or select a tool to execute.',
    'root@nethunter:~# '
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [terminalOutput]);

  const executeTool = (tool: Tool) => {
    setTerminalOutput(prev => {
      const newOutput = [...prev];
      // Remove the last prompt if it exists
      if (newOutput[newOutput.length - 1] === 'root@nethunter:~# ') {
        newOutput.pop();
      }
      
      newOutput.push(`root@nethunter:~# ${tool.command}`);
      newOutput.push(`[Simulated Execution] Starting ${tool.name}...`);
      
      // Simulate some output
      setTimeout(() => {
        setTerminalOutput(current => [
          ...current,
          `[*] Initializing modules for ${tool.name}...`,
          `[*] Target acquired. Running analysis...`,
          `[+] Task completed successfully.`,
          'root@nethunter:~# '
        ]);
      }, 1500);

      return newOutput;
    });
  };

  const activeCategoryData = CATEGORIES.find(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-zinc-950 text-emerald-500 font-mono flex flex-col md:flex-row overflow-hidden selection:bg-emerald-500/30">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 border-b md:border-b-0 md:border-r border-emerald-900/50 bg-zinc-950/80 backdrop-blur flex flex-col z-10">
        <div className="p-4 border-b border-emerald-900/50 flex items-center gap-3">
          <Shield className="w-6 h-6 text-emerald-400" />
          <h1 className="text-lg font-bold tracking-wider text-emerald-400">NETHUNTER<br/><span className="text-xs text-emerald-600">WEB SIMULATOR</span></h1>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-2">
            {CATEGORIES.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              
              return (
                <li key={category.id}>
                  <button
                    onClick={() => setActiveCategory(category.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md transition-all duration-200 text-left ${
                      isActive 
                        ? 'bg-emerald-900/40 text-emerald-300 border border-emerald-500/30 shadow-[0_0_10px_rgba(16,185,129,0.1)]' 
                        : 'text-emerald-600 hover:bg-emerald-900/20 hover:text-emerald-400'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : ''}`} />
                    <span className="text-sm tracking-wide">{category.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="p-4 border-t border-emerald-900/50 text-xs text-emerald-700 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Cpu className="w-3 h-3" /> <span>CPU: 12%</span>
          </div>
          <div className="flex items-center gap-2">
            <HardDrive className="w-3 h-3" /> <span>MEM: 2.4GB / 8GB</span>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Background Grid Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#064e3b1a_1px,transparent_1px),linear-gradient(to_bottom,#064e3b1a_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
        
        {/* Top Header */}
        <header className="h-14 border-b border-emerald-900/50 flex items-center px-6 bg-zinc-950/80 backdrop-blur z-10 justify-between">
          <div className="flex items-center gap-2 text-emerald-400">
            {activeCategoryData && <activeCategoryData.icon className="w-5 h-5" />}
            <h2 className="text-lg font-semibold tracking-wide">{activeCategoryData?.name}</h2>
          </div>
          <div className="flex items-center gap-2 text-xs text-emerald-600 bg-emerald-950/30 px-3 py-1 rounded-full border border-emerald-900/50">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            SYSTEM ONLINE
          </div>
        </header>

        {/* Tools Grid */}
        <div className="flex-1 overflow-y-auto p-6 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-4"
            >
              {activeCategoryData?.tools.map((tool) => (
                <div 
                  key={tool.id}
                  className="group bg-zinc-900/50 border border-emerald-900/40 rounded-lg p-5 hover:border-emerald-500/50 hover:bg-emerald-950/20 transition-all duration-300 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/0 group-hover:bg-emerald-500/50 transition-colors duration-300" />
                  
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-emerald-300 font-bold text-lg tracking-wide">{tool.name}</h3>
                    <button
                      onClick={() => executeTool(tool)}
                      className="flex items-center gap-2 bg-emerald-950/50 hover:bg-emerald-900/80 text-emerald-400 border border-emerald-800/50 hover:border-emerald-500/50 px-3 py-1.5 rounded text-xs uppercase tracking-wider transition-all active:scale-95"
                    >
                      <Play className="w-3 h-3" />
                      Execute
                    </button>
                  </div>
                  
                  <p className="text-emerald-600/80 text-sm mb-4 min-h-[40px]">
                    {tool.description}
                  </p>
                  
                  <div className="bg-black/50 rounded p-2 border border-emerald-900/30 flex items-center gap-2">
                    <TerminalIcon className="w-3 h-3 text-emerald-700" />
                    <code className="text-xs text-emerald-500/70 font-mono">{tool.command}</code>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Terminal Panel */}
        <div className="h-64 border-t border-emerald-900/50 bg-black flex flex-col z-10">
          <div className="flex items-center justify-between px-4 py-2 border-b border-emerald-900/30 bg-zinc-950">
            <div className="flex items-center gap-2 text-xs text-emerald-600 uppercase tracking-wider">
              <SquareTerminal className="w-4 h-4" />
              Terminal Output
            </div>
            <button 
              onClick={() => setTerminalOutput(['root@nethunter:~# '])}
              className="text-xs text-emerald-700 hover:text-emerald-400 transition-colors"
            >
              Clear
            </button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto font-mono text-sm leading-relaxed">
            {terminalOutput.map((line, i) => (
              <div key={i} className={`${line.startsWith('root@') ? 'text-emerald-400' : line.startsWith('[*]') ? 'text-blue-400' : line.startsWith('[+]') ? 'text-green-400' : 'text-emerald-600'}`}>
                {line}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>
        </div>
      </main>
      
      {/* Disclaimer Overlay (Optional but good for context) */}
      <div className="fixed bottom-4 right-4 z-50 pointer-events-none opacity-50">
        <div className="flex items-center gap-2 text-[10px] text-emerald-700 bg-black/50 px-2 py-1 rounded border border-emerald-900/30 backdrop-blur">
          <AlertTriangle className="w-3 h-3" />
          SIMULATED ENVIRONMENT
        </div>
      </div>
    </div>
  );
}
