import React, { useState, useEffect } from 'react';
import {
    X,
    Sparkles,
    CheckCircle2,
    ChevronDown,
    Layout,
    MessageSquare,
    ZoomIn,
    ZoomOut,
    Move,
    Smartphone,
    Monitor,
    Tablet,
    RefreshCw,
    Share,
    ArrowRight,
    Plus,
    ArrowLeft,
    Copy,
    Type,
    Image as ImageIcon,
    MousePointer2,
    Bot,
    ShoppingCart,
    BarChart,
    AlertTriangle
} from 'lucide-react';
import { Artifact } from '../types';

// --- MOCK DATA FOR MODAL ---
const getDetectedModules = (prdName: string) => {
    // Dynamic mock logic based on PRD title
    if (prdName.toLowerCase().includes('health') || prdName.toLowerCase().includes('patient') || prdName.toLowerCase().includes('nurse')) {
        return [
            { id: 'm1', name: 'Patient Vitals Dashboard', description: 'Real-time monitoring of heart rate, BP, and SPO2 with alert thresholds.', confidence: 'High' },
            { id: 'm2', name: 'Medication Schedule', description: 'Timeline view for administering drugs with confirmation workflows.', confidence: 'High' },
            { id: 'm3', name: 'Emergency Alert Modal', description: 'Critical screen overlay for rapid response team activation.', confidence: 'Medium' },
            { id: 'm4', name: 'Shift Handover Report', description: 'Summary view for nurse shift changes.', confidence: 'Optional' },
        ];
    }
    if (prdName.toLowerCase().includes('inventory') || prdName.toLowerCase().includes('shop') || prdName.toLowerCase().includes('stock')) {
        return [
            { id: 'm1', name: 'Dashboard Overview', description: 'Key metrics, alert panels, and quick actions for inventory managers.', confidence: 'High' },
            { id: 'm2', name: 'Inventory List & Filters', description: 'Data grid with advanced filtering, SKU lookup, and bulk edit capabilities.', confidence: 'High' },
            { id: 'm3', name: 'Scanner Interface (Mobile)', description: 'Handheld scanner UI for warehouse staff. Requires responsive layout.', confidence: 'Medium' },
            { id: 'm4', name: 'Reporting & Analytics', description: 'Historical data charts and export functionality.', confidence: 'Optional' },
        ];
    }
    // Default generic
    return [
        { id: 'm1', name: 'Home Dashboard', description: 'Main landing view with widget support.', confidence: 'High' },
        { id: 'm2', name: 'Settings Panel', description: 'User configuration and profile management.', confidence: 'High' },
        { id: 'm3', name: 'Data List View', description: 'Generic collection view with sort/filter.', confidence: 'Medium' },
    ];
}

interface PrototypeGenerationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onGenerate: (config: any) => void;
    prdTitle: string;
}

export const PrototypeGenerationModal = ({ isOpen, onClose, onGenerate, prdTitle }: PrototypeGenerationModalProps) => {
    const modules = getDetectedModules(prdTitle);
    const [selectedModules, setSelectedModules] = useState<string[]>([]);

    // Auto-select high confidence ones on mount
    useEffect(() => {
        if (isOpen) {
            setSelectedModules(modules.filter(m => m.confidence === 'High').map(m => m.id));
        }
    }, [isOpen, prdTitle]);

    const [deviceFrames, setDeviceFrames] = useState<string[]>(['Desktop Browser']);
    const availableFrames = ['Desktop Browser', 'Tablet (iPad Pro)', 'Mobile (iPhone 15)', 'WatchOS'];

    if (!isOpen) return null;

    const toggleModule = (id: string) => {
        if (selectedModules.includes(id)) {
            setSelectedModules(selectedModules.filter(m => m !== id));
        } else {
            setSelectedModules([...selectedModules, id]);
        }
    };

    const toggleFrame = (frame: string) => {
        if (deviceFrames.includes(frame)) {
            setDeviceFrames(deviceFrames.filter(f => f !== frame));
        } else {
            setDeviceFrames([...deviceFrames, frame]);
        }
    };

    const handleGenerate = () => {
        onGenerate({
            modules: modules.filter(m => selectedModules.includes(m.id)),
            deviceFrames
        });
    };

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-white rounded-t-xl">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-200">
                            <Layout className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-slate-900">Generate Prototype</h2>
                            <p className="text-xs text-slate-500">Configure your initial wireframe generation</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-6 max-h-[70vh] overflow-y-auto">
                    {/* Module Selection */}
                    <div className="mb-8">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="font-bold text-slate-900 text-sm">Detected Modules from PRD</h3>
                                <p className="text-xs text-slate-500 mt-1">AI analyzed <span className="font-semibold text-slate-700">"{prdTitle}"</span> and suggested these views.</p>
                            </div>
                            <button
                                onClick={() => setSelectedModules(modules.map(m => m.id))}
                                className="text-xs font-bold text-blue-600 hover:text-blue-700"
                            >
                                Select All
                            </button>
                        </div>
                        <div className="space-y-3">
                            {modules.map(module => (
                                <div
                                    key={module.id}
                                    onClick={() => toggleModule(module.id)}
                                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-3 ${selectedModules.includes(module.id) ? 'border-blue-500 bg-blue-50/50' : 'border-slate-200 hover:border-slate-300'}`}
                                >
                                    <div className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${selectedModules.includes(module.id) ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-300'}`}>
                                        {selectedModules.includes(module.id) && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className={`font-bold text-sm ${selectedModules.includes(module.id) ? 'text-blue-900' : 'text-slate-900'}`}>{module.name}</span>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${module.confidence === 'High' ? 'bg-green-100 text-green-700' :
                                                module.confidence === 'Medium' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'
                                                }`}>
                                                {module.confidence === 'High' ? 'High Confidence' : module.confidence === 'Medium' ? 'Medium Confidence' : 'Optional'}
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-500">{module.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Configuration */}
                    <div>
                        <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Device Frames (Select Multiple)</label>
                        <div className="grid grid-cols-2 gap-3">
                            {availableFrames.map(frame => (
                                <div
                                    key={frame}
                                    onClick={() => toggleFrame(frame)}
                                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${deviceFrames.includes(frame) ? 'border-purple-500 bg-purple-50' : 'border-slate-200 hover:border-purple-200'}`}
                                >
                                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${deviceFrames.includes(frame) ? 'bg-purple-600 border-purple-600' : 'bg-white border-slate-300'}`}>
                                        {deviceFrames.includes(frame) && <CheckCircle2 className="w-3 h-3 text-white" />}
                                    </div>
                                    <span className={`text-sm font-medium ${deviceFrames.includes(frame) ? 'text-purple-900' : 'text-slate-700'}`}>{frame}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-between items-center">
                    <div className="flex items-center text-xs text-slate-500 font-medium">
                        <Sparkles className="w-3.5 h-3.5 mr-1.5 text-purple-500" />
                        AI will generate {selectedModules.length * deviceFrames.length} screens
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 text-slate-600 font-bold text-sm hover:bg-slate-200 rounded-lg transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleGenerate}
                            disabled={selectedModules.length === 0 || deviceFrames.length === 0}
                            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg shadow-md shadow-blue-200 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
                        >
                            <Sparkles className="w-4 h-4" />
                            Generate Prototype
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};


// --- PROTOTYPE CANVAS ---

interface PrototypeCanvasProps {
    artifact: Artifact;
    onBack: () => void;
    onPreview: () => void;
    productName: string;
}

// High-Fidelity "ShopFlow" Desktop Flow
const SHOPFLOW_DESKTOP_NODES = [
    {
        id: 'd-home',
        title: 'Manager Dashboard',
        x: 80,
        y: 140,
        type: 'desktop-dashboard',
        connections: ['d-inventory']
    },
    {
        id: 'd-inventory',
        title: 'Inventory Master',
        x: 680,
        y: 140,
        type: 'desktop-list',
        connections: ['d-detail']
    },
    {
        id: 'd-detail',
        title: 'SKU Intelligence',
        x: 1080,
        y: 140,
        type: 'desktop-detail',
        connections: []
    }
];

// High-Fidelity "ShopFlow" Mobile Flow
const SHOPFLOW_MOBILE_NODES = [
    {
        id: 'm-home',
        title: 'Mobile Home',
        x: 80,
        y: 650,
        type: 'mobile-home',
        connections: ['m-scan']
    },
    {
        id: 'm-scan',
        title: 'Scan Item',
        x: 460,
        y: 650,
        type: 'mobile-scan',
        connections: ['m-detail']
    },
    {
        id: 'm-detail',
        title: 'Item Details',
        x: 840,
        y: 650,
        type: 'mobile-detail',
        connections: []
    }
];

export const ScreenNode = ({ title, active, onClick, x, y, type, connections = [] }: any) => {
    const isMobile = type.startsWith('mobile');
    const width = isMobile ? 'w-[320px]' : 'w-[540px]';
    const height = isMobile ? 'h-[640px]' : 'h-[380px]';

    return (
        <div
            className={`absolute ${width} ${height} bg-white rounded-2xl shadow-2xl border transition-all cursor-move group flex flex-col overflow-hidden ${active ? 'border-blue-600 ring-4 ring-blue-500/10 z-10' : 'border-slate-200 hover:border-slate-300 z-0'}`}
            style={{ left: x, top: y }}
            onClick={onClick}
        >
            {/* Header only for dragging visual */}
            <div className="h-6 bg-slate-50 border-b border-slate-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity absolute inset-x-0 top-0 cursor-grab active:cursor-grabbing z-50">
                <div className="w-10 h-1 rounded-full bg-slate-300"></div>
            </div>

            {/* HIGH-FIDELITY CONTENT */}
            <div className="flex-1 overflow-hidden relative">

                {/* --- DESKTOP DASHBOARD (High-Fi) --- */}
                {type === 'desktop-dashboard' && (
                    <div className="flex h-full font-sans text-slate-800">
                        {/* Sidebar */}
                        <div className="w-40 bg-[#0f172a] text-slate-400 p-3 flex flex-col gap-1">
                            <div className="flex items-center gap-2 text-white font-bold mb-4 px-2">
                                <div className="p-1 bg-blue-600 rounded"><Layout className="w-3 h-3" /></div>
                                <span className="text-xs">EVOQ</span>
                            </div>
                            <div className="bg-slate-800/50 text-white rounded p-2 text-[10px] font-medium flex items-center gap-2"><Layout className="w-3 h-3" /> Dashboard</div>
                            <div className="hover:bg-slate-800/30 rounded p-2 text-[10px] font-medium flex items-center gap-2 transition-colors"><Layout className="w-3 h-3" /> Inventory</div>
                            <div className="hover:bg-slate-800/30 rounded p-2 text-[10px] font-medium flex items-center gap-2 transition-colors"><ShoppingCart className="w-3 h-3" /> Orders</div>
                            <div className="hover:bg-slate-800/30 rounded p-2 text-[10px] font-medium flex items-center gap-2 transition-colors"><BarChart className="w-3 h-3" /> Analytics</div>

                            <div className="mt-auto flex items-center gap-2 px-2">
                                <div className="w-6 h-6 rounded-full bg-cover bg-[url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80')]"></div>
                                <div className="flex flex-col">
                                    <span className="text-[9px] text-white">Alex Morgan</span>
                                    <span className="text-[8px]">Principal Lead</span>
                                </div>
                            </div>
                        </div>

                        {/* Main Content */}
                        <div className="flex-1 bg-slate-50 p-4 overflow-hidden flex flex-col gap-3">
                            {/* Top Nav */}
                            <div className="flex justify-between items-center mb-1">
                                <h2 className="text-sm font-bold text-slate-900">Manager Dashboard</h2>
                                <div className="flex items-center gap-2">
                                    <div className="px-2 py-1 bg-white border border-slate-200 rounded text-[9px] text-slate-500">Dec 18 - Dec 24</div>
                                    <button className="bg-blue-600 text-white text-[9px] font-bold px-2 py-1 rounded shadow-sm">+ New Report</button>
                                </div>
                            </div>

                            {/* Metrics Row */}
                            <div className="grid grid-cols-4 gap-2">
                                <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-[8px] font-bold text-slate-500 uppercase">Inventory Value</span>
                                        <div className="p-0.5 bg-blue-50 text-blue-600 rounded"><Layout className="w-2.5 h-2.5" /></div>
                                    </div>
                                    <div className="text-lg font-bold text-slate-900 leading-none mb-1">$1.2M</div>
                                    <div className="text-[8px] text-green-600 font-medium">↑ 12.5% vs last month</div>
                                </div>
                                <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-[8px] font-bold text-slate-500 uppercase">Low Stock</span>
                                        <div className="p-0.5 bg-amber-50 text-amber-600 rounded"><AlertTriangle className="w-2.5 h-2.5" /></div>
                                    </div>
                                    <div className="text-lg font-bold text-slate-900 leading-none mb-1">42</div>
                                    <div className="text-[8px] text-red-500 font-medium">! 8 critical SKU's</div>
                                </div>
                                <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-[8px] font-bold text-slate-500 uppercase">Utilization</span>
                                        <div className="p-0.5 bg-purple-50 text-purple-600 rounded"><Layout className="w-2.5 h-2.5" /></div>
                                    </div>
                                    <div className="text-lg font-bold text-slate-900 leading-none mb-1">84%</div>
                                    <div className="w-full h-1 bg-slate-100 rounded-full mt-1 overflow-hidden"><div className="w-[84%] h-full bg-purple-600 rounded-full"></div></div>
                                </div>
                                <div className="bg-white p-2 rounded-lg border border-slate-100 shadow-sm">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-[8px] font-bold text-slate-500 uppercase">Pick Time</span>
                                        <div className="p-0.5 bg-emerald-50 text-emerald-600 rounded"><Layout className="w-2.5 h-2.5" /></div>
                                    </div>
                                    <div className="text-lg font-bold text-slate-900 leading-none mb-1">1.4m</div>
                                    <div className="text-[8px] text-emerald-600 font-medium">↓ 0.3m optimization</div>
                                </div>
                            </div>

                            <div className="flex gap-3 flex-1 min-h-0">
                                {/* Main Chart */}
                                <div className="flex-[2] bg-white rounded-lg border border-slate-100 p-3 shadow-sm flex flex-col">
                                    <div className="flex justify-between items-center mb-4">
                                        <div>
                                            <h3 className="text-xs font-bold text-slate-900">Inventory Trends</h3>
                                            <p className="text-[9px] text-slate-400">Weekly stock movement across all zones</p>
                                        </div>
                                    </div>
                                    <div className="flex-1 relative flex items-end justify-between px-2 pb-2 gap-10">
                                        {/* Mock Line Chart SVG */}
                                        <svg className="absolute inset-x-2 inset-y-2 overflow-visible" preserveAspectRatio="none">
                                            <path d="M0,80 C20,80 50,60 80,50 C110,40 140,55 170,40 C200,25 250,5 300,20" vectorEffect="non-scaling-stroke" fill="none" stroke="#3b82f6" strokeWidth="2" />
                                            <path d="M0,80 C20,80 50,60 80,50 C110,40 140,55 170,40 C200,25 250,5 300,20 V 100 H 0 Z" vectorEffect="non-scaling-stroke" fill="url(#gradient)" opacity="0.1" />
                                            <defs>
                                                <linearGradient id="gradient" x1="0" x2="0" y1="0" y2="1">
                                                    <stop offset="0%" stopColor="#3b82f6" />
                                                    <stop offset="100%" stopColor="white" stopOpacity="0" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                        <div className="z-10 w-2 h-2 rounded-full bg-blue-600 border-2 border-white shadow-sm absolute top-[48px] left-[80px]"></div>
                                        <div className="z-10 w-2 h-2 rounded-full bg-blue-600 border-2 border-white shadow-sm absolute top-[18px] right-0"></div>
                                    </div>
                                    <div className="flex justify-between text-[8px] text-slate-300 font-mono mt-2">
                                        <span>Dec 01</span><span>Dec 08</span><span>Dec 15</span><span>Dec 22</span><span>Today</span>
                                    </div>
                                </div>

                                {/* AI Insight Card */}
                                <div className="flex-1 bg-blue-600 rounded-lg p-3 text-white shadow-lg shadow-blue-200 flex flex-col">
                                    <div className="flex items-center gap-1.5 mb-2 font-bold text-[10px] text-blue-100">
                                        <Sparkles className="w-3 h-3" />
                                        AI Inventory Insight
                                    </div>
                                    <p className="text-[9px] leading-relaxed opacity-90 mb-3">
                                        "Based on current velocity in Zone A, we recommend re-routing 400 units of SKU-102 to Zone C to optimize picking paths."
                                    </p>
                                    <div className="mt-auto flex gap-2">
                                        <button className="flex-1 bg-white text-blue-600 text-[9px] font-bold py-1.5 rounded shadow-sm">Apply Change</button>
                                        <button className="px-2 py-1.5 bg-blue-700 rounded text-[9px] font-medium hover:bg-blue-800 transition-colors">Dismiss</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- DESKTOP LIST (High-Fi) --- */}
                {type === 'desktop-list' && (
                    <div className="flex h-full font-sans text-slate-800 bg-slate-50 p-4">
                        <div className="flex-1 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                            <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-white z-10">
                                <h3 className="font-bold text-sm text-slate-800">Inventory Master</h3>
                                <div className="flex gap-2">
                                    <div className="bg-slate-50 border border-slate-200 rounded px-2 py-1 text-[10px] text-slate-400 w-32 flex items-center">Search SKU...</div>
                                    <button className="p-1 bg-white border border-slate-200 rounded text-slate-500"><Layout className="w-3 h-3" /></button>
                                </div>
                            </div>
                            <div className="flex-1 overflow-hidden bg-slate-50/50 p-2 space-y-2">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className="bg-white border border-slate-100 rounded-md p-2 flex items-center gap-3 hover:shadow-sm transition-shadow group cursor-pointer">
                                        <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-300"><Layout className="w-4 h-4" /></div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between mb-0.5">
                                                <span className="font-bold text-xs text-slate-700">Zone-B Haptics Sensor</span>
                                                <span className="font-mono text-[10px] text-slate-400">SKU-892{i}</span>
                                            </div>
                                            <div className="flex items-center gap-3 text-[9px] text-slate-500">
                                                <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> In Stock (420)</span>
                                                <span>Zone B-14</span>
                                            </div>
                                        </div>
                                        <div className="px-2 py-1 bg-slate-50 rounded text-[9px] font-bold text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">View</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* --- DESKTOP DETAIL (High-Fi) --- */}
                {type === 'desktop-detail' && (
                    <div className="flex h-full font-sans text-slate-800 bg-slate-50 p-4">
                        <div className="flex-1 bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                            <div className="p-3 border-b border-slate-100 flex justify-between items-center bg-white z-10">
                                <h3 className="font-bold text-sm text-slate-800">SKU Intelligence</h3>
                                <div className="flex gap-2">
                                    <button className="p-1 bg-white border border-slate-200 rounded text-slate-500"><Layout className="w-3 h-3" /></button>
                                </div>
                            </div>
                            <div className="flex-1 overflow-y-auto p-4 flex gap-4">
                                <div className="w-1/3 flex flex-col gap-4">
                                    <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center border border-slate-200">
                                        <ImageIcon className="w-12 h-12 text-slate-300" />
                                    </div>
                                    <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                                        <h4 className="font-bold text-xs text-slate-800 mb-2">Current Stock</h4>
                                        <div className="flex items-end gap-1 mb-1">
                                            <span className="text-2xl font-bold text-slate-900">420</span>
                                            <span className="text-xs text-slate-500">units</span>
                                        </div>
                                        <div className="text-[9px] text-green-600 font-medium">In Stock across 3 zones</div>
                                    </div>
                                    <button className="w-full bg-blue-600 text-white text-xs font-bold py-2 rounded-lg shadow-sm shadow-blue-200">
                                        Add to Requisition
                                    </button>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900 mb-1">Zone-B Haptics Sensor v3</h2>
                                        <div className="flex items-center gap-2 text-xs text-slate-500">
                                            <span>SKU-8921</span>
                                            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                                            <span>Zone B-14</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <div className="px-2.5 py-1 bg-green-50 text-green-700 rounded-full text-[10px] font-bold border border-green-100">In Stock</div>
                                        <div className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold border border-slate-200">Electronics</div>
                                    </div>
                                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 space-y-2">
                                        <h4 className="font-bold text-xs text-slate-800">Description</h4>
                                        <p className="text-xs text-slate-600 leading-relaxed">
                                            Advanced haptics sensor designed for precise tactile feedback in industrial automation.
                                            Features low latency and high durability for demanding environments.
                                        </p>
                                    </div>
                                    <div className="bg-white p-3 rounded-lg border border-slate-100 space-y-2">
                                        <h4 className="font-bold text-xs text-slate-800">Specifications</h4>
                                        <div className="grid grid-cols-2 gap-y-2 text-xs">
                                            <div className="text-slate-400">Weight</div>
                                            <div className="font-medium text-slate-700 text-right">0.4 lbs</div>
                                            <div className="text-slate-400">Dimensions</div>
                                            <div className="font-medium text-slate-700 text-right">4x2x1 in</div>
                                            <div className="text-slate-400">Material</div>
                                            <div className="font-medium text-slate-700 text-right">Composite</div>
                                            <div className="text-slate-400">Operating Temp</div>
                                            <div className="font-medium text-slate-700 text-right">-20°C to 70°C</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}


                {/* --- MOBILE HOME (High-Fi) --- */}
                {type === 'mobile-home' && (
                    <div className="h-full bg-slate-50 flex flex-col font-sans">
                        {/* Header */}
                        <div className="bg-white px-5 pt-6 pb-2">
                            <div className="flex justify-between items-center mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-cover bg-[url('https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80')] shadow-sm"></div>
                                    <div>
                                        <div className="text-[10px] text-slate-400 font-medium">Welcome back,</div>
                                        <div className="text-sm font-bold text-slate-900">Alex Morgan</div>
                                    </div>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100 shadow-sm relative">
                                    <div className="absolute top-2 right-2.5 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></div>
                                    <Layout className="w-4 h-4" />
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-3 mb-6">
                                <button className="flex-1 bg-[#1e3a8a] text-white rounded-xl p-3 flex flex-col items-center gap-1 shadow-lg shadow-blue-900/20 active:scale-95 transition-transform">
                                    <div className="p-1.5 bg-white/10 rounded-lg mb-1"><Layout className="w-5 h-5" /></div>
                                    <span className="text-xs font-bold">Scan Item</span>
                                </button>
                                <button className="flex-1 bg-white border border-slate-100 text-slate-700 rounded-xl p-3 flex flex-col items-center gap-1 shadow-sm active:scale-95 transition-transform">
                                    <div className="p-1.5 bg-slate-50 text-slate-500 rounded-lg mb-1"><AlertTriangle className="w-5 h-5" /></div>
                                    <span className="text-xs font-bold">Report Issue</span>
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 px-5 py-2 overflow-y-auto space-y-5">
                            {/* Inventory Overview section */}
                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <h3 className="font-bold text-slate-800 text-sm">Inventory Overview</h3>
                                    <button className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">Details</button>
                                </div>
                                <div className="flex gap-3">
                                    <div className="flex-1 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-2"><Layout className="w-4 h-4" /></div>
                                        <div className="text-[10px] text-slate-400 font-medium mb-0.5">Total Stock</div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg font-bold text-slate-900">14.2k</span>
                                            <span className="text-[8px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded-full">+12%</span>
                                        </div>
                                    </div>
                                    <div className="flex-1 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                                        <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center mb-2"><Layout className="w-4 h-4" /></div>
                                        <div className="text-[10px] text-slate-400 font-medium mb-0.5">Pending</div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg font-bold text-slate-900">48</span>
                                            <span className="text-[8px] font-bold text-orange-700 bg-orange-50 px-1.5 py-0.5 rounded-full">Action</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* AI Recommendation Card */}
                            <div className="bg-[#eff6ff] rounded-2xl p-4 border border-blue-100">
                                <div className="flex items-center gap-2 mb-2">
                                    <Sparkles className="w-4 h-4 text-blue-600" />
                                    <span className="text-xs font-bold text-blue-900">AI Recommendation</span>
                                </div>
                                <p className="text-[11px] text-blue-800/80 leading-snug mb-3">
                                    Restock "Zone-B Haptics" predicted to run out in 3 days based on current trends.
                                </p>
                                <button className="w-full bg-[#4f46e5] text-white py-2.5 rounded-xl text-xs font-bold shadow-md shadow-indigo-200">
                                    Apply Suggestion
                                </button>
                            </div>

                            {/* Recent Activity Mock */}
                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <h3 className="font-bold text-slate-800 text-sm">Recent Activity</h3>
                                    <button className="text-[10px] font-bold text-slate-400">View all</button>
                                </div>
                                <div className="space-y-2">
                                    <div className="bg-white p-3 rounded-xl border border-slate-100 flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500"><Layout className="w-4 h-4" /></div>
                                        <div className="flex-1">
                                            <div className="text-xs font-bold text-slate-800">Stock Update</div>
                                            <div className="text-[10px] text-slate-400">Zone A-12 • 2 mins ago</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Nav */}
                        <div className="bg-white border-t border-slate-100 px-6 py-2 flex justify-between items-center text-[9px] font-medium text-slate-400">
                            <div className="flex flex-col items-center gap-1 text-blue-700">
                                <div className="p-1"><Layout className="w-5 h-5" /></div>
                                <span>Home</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 hover:text-slate-600 transition-colors">
                                <div className="p-1"><Layout className="w-5 h-5" /></div>
                                <span>Inventory</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 hover:text-slate-600 transition-colors">
                                <div className="p-1"><BarChart className="w-5 h-5" /></div>
                                <span>Analytics</span>
                            </div>
                            <div className="flex flex-col items-center gap-1 hover:text-slate-600 transition-colors">
                                <div className="p-1"><Layout className="w-5 h-5" /></div>
                                <span>Profile</span>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- MOBILE DETAIL (High-Fi) --- */}
                {type === 'mobile-detail' && (
                    <div className="flex h-full flex-col bg-slate-50 font-sans relative">
                        {/* Back Header */}
                        <div className="bg-white p-4 border-b border-slate-100 flex items-center gap-3 sticky top-0 z-10">
                            <button className="p-1 hover:bg-slate-50 rounded-full"><ArrowLeft className="w-5 h-5 text-slate-700" /></button>
                            <h3 className="font-bold text-slate-900">Zone-B Haptics</h3>
                        </div>

                        <div className="flex-1 overflow-y-auto p-5 pb-20">
                            <div className="aspect-square bg-white rounded-2xl border border-slate-100 mb-5 flex items-center justify-center p-8 shadow-sm">
                                <ImageIcon className="w-full h-full text-slate-200" />
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between items-start mb-1">
                                        <h2 className="text-xl font-bold text-slate-900">Haptics Sensor v3</h2>
                                        <span className="text-lg font-bold text-blue-600">$124.00</span>
                                    </div>
                                    <div className="text-xs text-slate-500">SKU-8921 • Zone B-14</div>
                                </div>

                                <div className="flex gap-2 py-2">
                                    <div className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-xs font-bold border border-green-100">In Stock (420)</div>
                                    <div className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold border border-slate-200">Electronics</div>
                                </div>

                                <div className="bg-white p-4 rounded-xl border border-slate-100 space-y-3">
                                    <h4 className="font-bold text-sm text-slate-800 border-b border-slate-50 pb-2">Specifications</h4>
                                    <div className="grid grid-cols-2 gap-y-3 text-xs">
                                        <div className="text-slate-400">Weight</div>
                                        <div className="font-medium text-slate-700 text-right">0.4 lbs</div>
                                        <div className="text-slate-400">Dimensions</div>
                                        <div className="font-medium text-slate-700 text-right">4x2x1 in</div>
                                        <div className="text-slate-400">Material</div>
                                        <div className="font-medium text-slate-700 text-right">Composite</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Sticky CTA */}
                        <div className="absolute bottom-0 inset-x-0 bg-white border-t border-slate-100 p-4 pb-6">
                            <button className="w-full bg-[#1e3a8a] text-white py-3 rounded-xl font-bold font-sans shadow-lg shadow-blue-900/10">
                                Add to Scan List
                            </button>
                        </div>
                    </div>
                )}

                {/* --- MOBILE SCAN (High-Fi) --- */}
                {type === 'mobile-scan' && (
                    <div className="h-full bg-black relative flex flex-col items-center">
                        <div className="absolute top-0 inset-x-0 p-4 z-10 flex justify-between">
                            <button className="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center backdrop-blur"><ArrowLeft className="w-4 h-4" /></button>
                            <button className="w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center backdrop-blur"><Sparkles className="w-4 h-4" /></button>
                        </div>

                        {/* Camera Viewport Mock */}
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&q=80')] bg-cover opacity-60"></div>

                        {/* Scanner UI Overlay */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <div className="w-64 h-64 border-2 border-white/50 rounded-3xl relative">
                                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white -mt-1 -ml-1 rounded-tl-lg"></div>
                                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white -mt-1 -mr-1 rounded-tr-lg"></div>
                                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white -mb-1 -ml-1 rounded-bl-lg"></div>
                                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white -mb-1 -mr-1 rounded-br-lg"></div>
                                <div className="absolute top-1/2 w-full h-0.5 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,1)] animate-pulse"></div>
                            </div>
                            <div className="mt-8 px-4 py-2 bg-black/60 backdrop-blur rounded-full text-white text-xs font-bold border border-white/20">
                                Point at SKU barcode
                            </div>
                        </div>

                        {/* Bottom Controls */}
                        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black/80 to-transparent flex items-end justify-center pb-8 gap-8">
                            <button className="p-3 rounded-full bg-white/10 text-white backdrop-blur"><ImageIcon className="w-5 h-5" /></button>
                            <div className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center bg-white/20 backdrop-blur">
                                <div className="w-12 h-12 bg-white rounded-full"></div>
                            </div>
                            <button className="p-3 rounded-full bg-white/10 text-white backdrop-blur"><Layout className="w-5 h-5" /></button>
                        </div>
                    </div>
                )}

            </div>

            {/* Connection Handles */}
            <div className="absolute top-1/2 -right-1.5 w-3 h-3 bg-white border-2 border-slate-400 rounded-full hover:border-blue-500 transition-all cursor-cell z-20"></div>
            {connections.length > 0 && (
                <svg className="absolute top-0 left-0 w-[500px] h-[700px] pointer-events-none -z-10 overflow-visible">
                    <path
                        d={`M ${isMobile ? 320 : 540} ${isMobile ? 320 : 190} C ${isMobile ? 400 : 620} ${isMobile ? 320 : 190}, ${isMobile ? 420 : 640} ${isMobile ? 320 : 190}, ${isMobile ? 440 : 660} ${isMobile ? 320 : 190}`}
                        fill="none"
                        stroke="#94a3b8"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        markerEnd="url(#arrowhead)"
                    />
                </svg>
            )}
        </div>
    )
}

export const PrototypeCanvas = ({ artifact, onBack, onPreview, productName }: PrototypeCanvasProps) => {
    const [zoom, setZoom] = useState(85);
    const [activeScreen, setActiveScreen] = useState('d-home');
    const [messages, setMessages] = useState([
        { role: 'ai', content: `I've generated a dual-platform wireframe flow for "${productName}". Review the high-fidelity structural connections below.` }
    ]);
    const [inputValue, setInputValue] = useState('');

    const handleSendMessage = () => {
        if (!inputValue.trim()) return;
        const userMsg = { role: 'user', content: inputValue };
        setMessages(prev => [...prev, userMsg]);
        setInputValue('');

        setTimeout(() => {
            setMessages(prev => [...prev, {
                role: 'ai',
                content: `Updating wireframes to include "${inputValue}". Changes applied to both views.`
            }]);
        }, 1200);
    };

    return (
        <div className="h-screen flex flex-col bg-slate-50 overflow-hidden font-sans">
            {/* 1. Header Navigation */}
            <header className="bg-white border-b border-slate-200 px-6 py-3 flex justify-between items-center z-20 shadow-sm relative">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="text-slate-500 hover:text-slate-700 hover:bg-slate-100 p-2 rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                            <span className="text-slate-600">{productName}</span>
                            <span className="text-slate-300">/</span>
                            <span>Prototypes</span>
                        </div>
                        <h1 className="text-lg font-bold text-slate-900 tracking-tight">{artifact.title}</h1>
                    </div>
                </div>

                {/* Toolbar */}
                <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-2">
                    <div className="bg-slate-100 rounded-lg p-1 flex items-center border border-slate-200">
                        <button className="px-3 py-1.5 rounded-md bg-white shadow-sm text-xs font-bold text-slate-800 border border-slate-200 flex items-center gap-2">
                            <Monitor className="w-3.5 h-3.5" /> Desktop
                        </button>
                        <button className="px-3 py-1.5 rounded-md text-xs font-medium text-slate-500 hover:text-slate-700 flex items-center gap-2 hover:bg-slate-200/50 transition-colors">
                            <Smartphone className="w-3.5 h-3.5" /> Mobile
                        </button>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg shadow-sm flex items-center p-1 gap-1">
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded" onClick={() => setZoom(z => Math.max(z - 10, 20))}><ZoomOut className="w-4 h-4" /></button>
                        <span className="text-xs font-mono text-slate-500 w-10 text-center">{zoom}%</span>
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded" onClick={() => setZoom(z => Math.min(z + 10, 200))}><ZoomIn className="w-4 h-4" /></button>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50">
                        <Share className="w-4 h-4" /> Share
                    </button>
                    <button
                        onClick={onPreview}
                        className="flex items-center gap-2 px-4 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 shadow-sm shadow-blue-200"
                    >
                        <Smartphone className="w-4 h-4" /> Preview
                    </button>
                </div>
            </header>

            {/* 2. Main Workspace */}
            <div className="flex-1 flex overflow-hidden">
                {/* Canvas Area */}
                <div className="flex-1 bg-slate-50/50 relative overflow-auto bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] cursor-grab active:cursor-grabbing">
                    <div className="absolute inset-0 min-w-[2000px] min-h-[1200px] origin-top-left transition-transform duration-200" style={{ transform: `scale(${zoom / 100})` }}>

                        {/* Connecting Lines Layer */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                            <defs>
                                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                                    <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                                </marker>
                            </defs>
                        </svg>

                        {/* Swimlane Labels */}
                        <div className="absolute left-6 top-[100px] font-bold text-slate-300 text-6xl opacity-20 pointer-events-none uppercase tracking-widest">Desktop Wireframe</div>
                        <div className="absolute left-6 top-[530px] font-bold text-slate-300 text-6xl opacity-20 pointer-events-none uppercase tracking-widest">Mobile Wireframe</div>

                        {/* Desktop Nodes */}
                        {SHOPFLOW_DESKTOP_NODES.map(screen => (
                            <ScreenNode key={screen.id} {...screen} active={activeScreen === screen.id} onClick={() => setActiveScreen(screen.id)} />
                        ))}

                        {/* Mobile Nodes */}
                        {SHOPFLOW_MOBILE_NODES.map(screen => (
                            <ScreenNode key={screen.id} {...screen} active={activeScreen === screen.id} onClick={() => setActiveScreen(screen.id)} />
                        ))}

                        {/* Parallel Connection Indicator */}
                        <div className="absolute left-[210px] top-[370px] flex flex-col items-center gap-2 opacity-30">
                            <div className="w-0.5 h-32 bg-slate-400 border-l border-dashed"></div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="w-80 bg-white border-l border-slate-200 flex flex-col shadow-2xl z-20">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-purple-600" />
                            AI Copilot
                        </h3>
                        <div className="flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-[10px] text-slate-500 font-medium">Online</span>
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
                        {messages.map((msg, i) => (
                            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                {msg.role === 'ai' && (
                                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 shrink-0 mt-1 flex items-center justify-center text-white shadow-md">
                                        <Bot className="w-4 h-4" />
                                    </div>
                                )}
                                <div className={`p-3 rounded-2xl text-xs leading-relaxed max-w-[85%] shadow-sm ${msg.role === 'ai' ? 'bg-white border border-slate-100 text-slate-700 rounded-tl-none' : 'bg-blue-600 text-white rounded-tr-none'}`}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 bg-white border-t border-slate-200">
                        <div className="relative">
                            <textarea
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 pr-10 text-xs focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-shadow"
                                placeholder="Describe modification..."
                                rows={3}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSendMessage();
                                    }
                                }}
                            />
                            <button
                                onClick={handleSendMessage}
                                disabled={!inputValue.trim()}
                                className="absolute bottom-2.5 right-2.5 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors shadow-sm"
                            >
                                <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Temp icon helper
const MoreSquare = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <circle cx="12" cy="12" r="1" />
        <circle cx="19" cy="12" r="1" />
        <circle cx="5" cy="12" r="1" />
    </svg>
);
