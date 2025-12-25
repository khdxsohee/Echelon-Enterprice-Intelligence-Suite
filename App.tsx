
import React, { useState, useMemo } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, Cell 
} from 'recharts';
import { ICONS, MOCK_DATA } from './constants';
import { ViewType, Product, Customer, SaleRecord } from './types';
import { 
  getBusinessInsights, 
  getInventoryForecast, 
  generateSalesSummary, 
  generateCustomerOutreach 
} from './services/geminiService';

// --- Components ---

const Sidebar: React.FC<{ currentView: ViewType, setView: (v: ViewType) => void }> = ({ currentView, setView }) => {
  const menuItems: { id: ViewType, label: string, icon: React.FC }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: ICONS.Dashboard },
    { id: 'inventory', label: 'Inventory', icon: ICONS.Inventory },
    { id: 'sales', label: 'Sales Orders', icon: ICONS.Sales },
    { id: 'customers', label: 'Client CRM', icon: ICONS.Customers },
    { id: 'ai-consultant', label: 'Echelon Advisor', icon: ICONS.AI },
  ];

  return (
    <aside className="w-64 bg-slate-950 text-white h-screen fixed left-0 top-0 shadow-2xl z-50">
      <div className="p-8">
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <span className="bg-indigo-600 text-white px-2 py-1 rounded-lg">EH</span>
          Echelon
        </h1>
        <p className="text-slate-400 text-[10px] mt-2 uppercase tracking-[0.2em] font-bold">Enterprise Suite</p>
      </div>
      <nav className="mt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-3 px-8 py-4 transition-all duration-300 relative group ${
              currentView === item.id 
              ? 'bg-white/10 text-white' 
              : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {currentView === item.id && <div className="absolute left-0 w-1 h-6 bg-indigo-500 rounded-r-full"></div>}
            <item.icon />
            <span className="font-semibold text-sm">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="absolute bottom-0 w-full p-8 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold border border-white/10">AD</div>
          <div>
            <p className="text-sm font-bold">Executive Admin</p>
            <p className="text-[10px] text-slate-500 uppercase font-black">Platinum Tier</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const StatCard: React.FC<{ title: string, value: string, change: string, isPositive: boolean }> = ({ title, value, change, isPositive }) => (
  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all hover:-translate-y-1">
    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">{title}</p>
    <div className="flex items-end justify-between">
      <h3 className="text-3xl font-black text-slate-900">{value}</h3>
      <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
        {isPositive ? '↑' : '↓'} {change}
      </div>
    </div>
  </div>
);

// --- Section Views ---

const InventoryView: React.FC<{ products: Product[], setProducts: React.Dispatch<React.SetStateAction<Product[]>> }> = ({ products, setProducts }) => {
  const [forecast, setForecast] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', category: 'Electronics', price: '', stock: '' });

  const handleForecast = async () => {
    setLoading(true);
    const data = await getInventoryForecast(products);
    setForecast(data);
    setLoading(false);
  };

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    const p: Product = {
      id: Math.random().toString(36).substr(2, 9),
      name: newProduct.name,
      category: newProduct.category,
      price: parseFloat(newProduct.price),
      stock: parseInt(newProduct.stock) || 0,
      sales: 0
    };
    setProducts([...products, p]);
    setShowAdd(false);
    setNewProduct({ name: '', category: 'Electronics', price: '', stock: '' });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Inventory Ecosystem</h2>
          <p className="text-slate-500 text-sm">Tracking {products.length} enterprise-grade assets</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowAdd(!showAdd)}
            className="bg-white border-2 border-slate-200 hover:border-indigo-600 text-slate-700 hover:text-indigo-600 px-6 py-2.5 rounded-2xl font-bold transition-all"
          >
            {showAdd ? 'Cancel' : 'Register Asset'}
          </button>
          <button 
            onClick={handleForecast}
            disabled={loading}
            className="bg-slate-900 hover:bg-black shadow-lg shadow-slate-200 text-white px-6 py-2.5 rounded-2xl font-bold transition-all flex items-center gap-2"
          >
            {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <ICONS.AI />}
            Echelon Forecast
          </button>
        </div>
      </div>

      {showAdd && (
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-4 animate-in zoom-in-95 duration-200">
          <input className="px-4 py-2 rounded-xl bg-white border border-slate-200 outline-none" placeholder="Asset Name" value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
          <input className="px-4 py-2 rounded-xl bg-white border border-slate-200 outline-none" placeholder="Unit Price ($)" type="number" value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} />
          <input className="px-4 py-2 rounded-xl bg-white border border-slate-200 outline-none" placeholder="Quantity" type="number" value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: e.target.value})} />
          <button onClick={addProduct} className="bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700">Commit Changes</button>
        </div>
      )}

      {forecast.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {forecast.map((f, i) => (
            <div key={i} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group">
               <div className={`absolute top-0 left-0 w-1 h-full ${f.urgency === 'High' ? 'bg-rose-500' : 'bg-amber-500'}`}></div>
              <div className="flex justify-between items-start mb-2">
                <p className="font-black text-slate-900">{f.itemName}</p>
                <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-md ${f.urgency === 'High' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'}`}>
                  {f.urgency}
                </span>
              </div>
              <p className="text-sm text-slate-500 italic">"{f.reason}"</p>
            </div>
          ))}
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Asset</th>
              <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Sector</th>
              <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Valuation</th>
              <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Units</th>
              <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Efficiency</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-8 py-5 font-bold text-slate-900">{p.name}</td>
                <td className="px-8 py-5 text-slate-500">{p.category}</td>
                <td className="px-8 py-5 font-bold text-indigo-600">${p.price.toFixed(2)}</td>
                <td className="px-8 py-5 font-medium">
                  <span className={p.stock < 10 ? 'text-rose-500' : 'text-slate-700'}>{p.stock}</span>
                </td>
                <td className="px-8 py-5">
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden max-w-[100px]">
                    <div className="bg-indigo-500 h-full" style={{ width: `${Math.min(100, (p.sales / 500) * 100)}%` }}></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SalesView: React.FC<{ 
  sales: SaleRecord[], 
  products: Product[], 
  recordSale: (sale: Omit<SaleRecord, 'id'>) => void 
}> = ({ sales, products, recordSale }) => {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState('');
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [order, setOrder] = useState({ productId: '', customerName: '', amount: '' });

  const handleGenerateSummary = async () => {
    setLoading(true);
    const res = await generateSalesSummary(sales.slice(0, 10));
    setSummary(res);
    setLoading(false);
  };

  const submitOrder = () => {
    if (!order.productId || !order.customerName) return;
    const prod = products.find(p => p.id === order.productId);
    recordSale({
      date: new Date().toISOString(),
      amount: prod ? prod.price : 0,
      customerName: order.customerName,
      productId: order.productId
    });
    setShowOrderForm(false);
    setOrder({ productId: '', customerName: '', amount: '' });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center bg-white p-8 rounded-3xl border border-slate-100">
        <div>
          <h2 className="text-2xl font-black text-slate-900">Revenue Stream Analysis</h2>
          <p className="text-slate-500 text-sm">Aggregating {sales.length} enterprise transactions</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setShowOrderForm(!showOrderForm)}
            className="bg-white border-2 border-slate-200 hover:border-indigo-600 text-slate-700 px-6 py-2.5 rounded-2xl font-bold transition-all"
          >
            {showOrderForm ? 'Cancel' : 'New Transaction'}
          </button>
          <button 
            onClick={handleGenerateSummary}
            className="bg-slate-900 text-white px-6 py-2.5 rounded-2xl font-bold shadow-lg shadow-slate-100 flex items-center gap-2 hover:bg-black"
          >
            {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <ICONS.Sales />}
            Strategic Review
          </button>
        </div>
      </div>

      {showOrderForm && (
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
          <select 
            className="px-4 py-2 rounded-xl bg-white border border-slate-200 outline-none" 
            value={order.productId}
            onChange={e => setOrder({...order, productId: e.target.value})}
          >
            <option value="">Select Asset</option>
            {products.map(p => <option key={p.id} value={p.id}>{p.name} (${p.price})</option>)}
          </select>
          <input className="px-4 py-2 rounded-xl bg-white border border-slate-200 outline-none" placeholder="Client Entity" value={order.customerName} onChange={e => setOrder({...order, customerName: e.target.value})} />
          <button onClick={submitOrder} className="bg-indigo-600 text-white rounded-xl font-bold">Process Order</button>
        </div>
      )}

      {summary && (
        <div className="bg-white p-8 rounded-3xl border border-indigo-100 shadow-sm animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-2 text-indigo-600 mb-4">
            <ICONS.AI />
            <span className="font-black text-xs uppercase tracking-widest">Echelon Strategic Summary</span>
          </div>
          <p className="text-slate-700 whitespace-pre-wrap text-sm leading-relaxed">{summary}</p>
        </div>
      )}

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Client</th>
              <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Date</th>
              <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Status</th>
              <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sales.map(s => (
              <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5">
                  <p className="font-bold text-slate-900">{s.customerName}</p>
                </td>
                <td className="px-8 py-5 text-slate-500 text-sm">
                  {new Date(s.date).toLocaleDateString()}
                </td>
                <td className="px-8 py-5">
                  <span className="bg-emerald-50 text-emerald-600 px-2 py-1 rounded-md text-[10px] font-black uppercase">Settled</span>
                </td>
                <td className="px-8 py-5 text-right font-black text-slate-900">
                  ${s.amount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const CustomersView: React.FC<{ customers: Customer[] }> = ({ customers }) => {
  const [selectedCust, setSelectedCust] = useState<Customer | null>(null);
  const [outreach, setOutreach] = useState('');
  const [loading, setLoading] = useState(false);

  const handleOutreach = async (c: Customer) => {
    setSelectedCust(c);
    setLoading(true);
    setOutreach('');
    const res = await generateCustomerOutreach(c);
    setOutreach(res || '');
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-8 rounded-3xl border border-slate-100">
        <h2 className="text-2xl font-black text-slate-900">Strategic CRM</h2>
        <p className="text-slate-500 text-sm">Nurturing {customers.length} high-value corporate relationships</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Client Entity</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest">Tier</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-right">LTV</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase text-slate-400 tracking-widest text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {customers.map(c => (
                <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <p className="font-bold text-slate-900">{c.name}</p>
                    <p className="text-[10px] text-slate-400">{c.email}</p>
                  </td>
                  <td className="px-8 py-5">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase ${c.status === 'active' ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                      {c.status === 'active' ? 'Platinum' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right font-black text-slate-900">${c.totalSpent.toLocaleString()}</td>
                  <td className="px-8 py-5 text-center">
                    <button 
                      onClick={() => handleOutreach(c)}
                      className="text-indigo-600 hover:text-indigo-800 text-xs font-bold"
                    >
                      Draft Briefing
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-fit sticky top-8">
          <h3 className="font-black text-slate-900 mb-4 flex items-center gap-2">
            <ICONS.AI /> Personalized Briefing
          </h3>
          {!selectedCust ? (
            <div className="text-center py-12 text-slate-300">
              <p className="text-3xl mb-2">📜</p>
              <p className="text-sm">Select a client for AI briefing</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Entity</p>
                <p className="font-black text-slate-900">{selectedCust.name}</p>
              </div>
              {loading ? (
                <div className="flex justify-center py-8">
                  <div className="w-6 h-6 border-4 border-slate-100 border-t-indigo-600 rounded-full animate-spin"></div>
                </div>
              ) : (
                <div className="animate-in fade-in duration-300">
                  <textarea 
                    className="w-full h-64 text-sm bg-slate-50 border border-slate-100 rounded-2xl p-4 outline-none resize-none leading-relaxed"
                    value={outreach}
                    readOnly
                  />
                  <button className="w-full mt-4 py-3 bg-slate-900 text-white rounded-2xl font-bold shadow-lg hover:bg-black transition-all">
                    Copy Briefing
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main Dashboard ---

const DashboardView: React.FC<{ sales: SaleRecord[], products: Product[], customers: Customer[] }> = ({ sales, products, customers }) => {
  const totalRev = useMemo(() => sales.reduce((acc, s) => acc + s.amount, 0), [sales]);
  const activeCustCount = useMemo(() => customers.filter(c => c.status === 'active').length, [customers]);
  const avgOrder = useMemo(() => sales.length > 0 ? totalRev / sales.length : 0, [totalRev, sales]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Enterprise Revenue" value={`$${totalRev.toLocaleString()}`} change="+21.4%" isPositive={true} />
        <StatCard title="Global Entities" value={activeCustCount.toString()} change="+8.1%" isPositive={true} />
        <StatCard title="Avg Transaction" value={`$${avgOrder.toFixed(0)}`} change="-0.4%" isPositive={false} />
        <StatCard title="Active Assets" value={products.length.toString()} change="+3" isPositive={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-lg font-black text-slate-900">Performance Projections</h3>
            <div className="bg-slate-50 p-1 rounded-xl flex gap-1">
              <button className="px-3 py-1 bg-white shadow-sm rounded-lg text-[10px] font-black text-indigo-600">Q3</button>
              <button className="px-3 py-1 text-[10px] font-black text-slate-400">YTD</button>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_DATA.salesData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '16px'}}
                />
                <Area type="monotone" dataKey="revenue" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
          <h3 className="text-lg font-black text-slate-900 mb-8">Asset Allocation</h3>
          <div className="flex-1 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={products.slice(0, 5)}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 8, fontWeight: 700}} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="stock" radius={[8, 8, 8, 8]}>
                  {products.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#1e293b', '#4f46e5', '#818cf8', '#c7d2fe'][index % 4]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 space-y-4">
            <div className="flex justify-between items-center p-3 bg-rose-50 rounded-2xl border border-rose-100">
               <span className="text-xs font-bold text-rose-600">Critical Low Stock</span>
               <span className="font-black text-rose-700">2 Units</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-emerald-50 rounded-2xl border border-emerald-100">
               <span className="text-xs font-bold text-emerald-600">Optimized Assets</span>
               <span className="font-black text-emerald-700">{products.length - 2} Units</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const AIConsultantView: React.FC<{ products: Product[], sales: SaleRecord[], customers: Customer[] }> = ({ products, sales, customers }) => {
  const [query, setQuery] = useState('');
  const [chat, setChat] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;
    const userMsg = query;
    setQuery('');
    setChat(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);

    const businessContext = {
      assets: products,
      transactions: sales.slice(-10),
      clientBase: customers.length
    };

    const aiRes = await getBusinessInsights(businessContext, userMsg);
    setChat(prev => [...prev, { role: 'ai', content: aiRes || 'No response' }]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-160px)]">
      <div className="flex-1 overflow-y-auto space-y-6 mb-4 pr-2 custom-scrollbar">
        {chat.length === 0 && (
          <div className="text-center mt-20 max-w-xl mx-auto">
            <div className="w-20 h-20 bg-slate-900 rounded-[32px] flex items-center justify-center mx-auto mb-6 text-white shadow-2xl">
              <ICONS.AI />
            </div>
            <h3 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Echelon Strategic Advisor</h3>
            <p className="text-slate-500 leading-relaxed">
              "Analyze current market position", "Draft expansion strategy", or "Audit financial transactions for risk".
            </p>
          </div>
        )}
        {chat.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
            <div className={`max-w-[80%] px-6 py-4 rounded-3xl ${
              msg.role === 'user' 
              ? 'bg-slate-900 text-white rounded-tr-none shadow-xl' 
              : 'bg-white text-slate-800 shadow-sm border border-slate-100 rounded-tl-none whitespace-pre-wrap leading-relaxed'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white px-6 py-4 rounded-3xl rounded-tl-none shadow-sm border border-slate-100 flex items-center gap-3">
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
      </div>

      <div className="relative group">
        <input 
          type="text" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Consult the Echelon Intelligence..."
          className="w-full bg-white border-2 border-slate-100 rounded-[32px] px-8 py-5 pr-20 focus:ring-4 focus:ring-slate-100 focus:border-slate-900 outline-none transition-all shadow-xl"
        />
        <button 
          onClick={handleSend}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white p-3.5 rounded-[24px] hover:bg-black transition-all shadow-lg active:scale-90"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
        </button>
      </div>
    </div>
  );
};

// --- App Root ---

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewType>('dashboard');
  const [products, setProducts] = useState<Product[]>(MOCK_DATA.products);
  const [customers, setCustomers] = useState<Customer[]>(MOCK_DATA.customers);
  const [sales, setSales] = useState<SaleRecord[]>([]);

  const recordSale = (newSale: Omit<SaleRecord, 'id'>) => {
    const saleWithId: SaleRecord = { ...newSale, id: Math.random().toString(36).substr(2, 9) };
    setSales(prev => [saleWithId, ...prev]);
    setProducts(prev => prev.map(p => {
      if (p.id === newSale.productId) {
        return { ...p, stock: Math.max(0, p.stock - 1), sales: p.sales + 1 };
      }
      return p;
    }));
    setCustomers(prev => prev.map(c => {
      if (c.name === newSale.customerName) {
        return { ...c, totalSpent: c.totalSpent + newSale.amount, status: 'active' as const };
      }
      return c;
    }));
  };

  const renderContent = () => {
    switch(currentView) {
      case 'dashboard': return <DashboardView sales={sales} products={products} customers={customers} />;
      case 'inventory': return <InventoryView products={products} setProducts={setProducts} />;
      case 'sales': return <SalesView sales={sales} products={products} recordSale={recordSale} />;
      case 'customers': return <CustomersView customers={customers} />;
      case 'ai-consultant': return <AIConsultantView products={products} sales={sales} customers={customers} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] flex text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Sidebar currentView={currentView} setView={setView} />
      
      <main className="flex-1 ml-64 p-12 max-w-7xl">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-slate-900">
              {currentView.charAt(0).toUpperCase() + currentView.slice(1).replace('-', ' ')}
            </h2>
            <p className="text-slate-400 font-bold text-sm mt-1 uppercase tracking-wider">Echelon Enterprise Intelligence</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Network Secure</span>
            </div>
            <button className="w-12 h-12 flex items-center justify-center bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <ICONS.AI />
            </button>
          </div>
        </header>

        {renderContent()}
      </main>

      <footer className="fixed bottom-8 right-8 z-50">
        <button 
          onClick={() => setView('ai-consultant')}
          className="bg-slate-900 text-white w-16 h-16 rounded-[24px] shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group"
        >
          <ICONS.AI />
          <span className="absolute right-full mr-4 bg-slate-950 text-white text-[10px] font-black py-2 px-4 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap uppercase tracking-widest">
            Echelon AI Advisor
          </span>
        </button>
      </footer>
    </div>
  );
};

export default App;
