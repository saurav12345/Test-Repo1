import { useState } from 'react'
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Boxes,
  ChevronDown,
  CircleHelp,
  Command,
  CreditCard,
  Database,
  ExternalLink,
  LayoutDashboard,
  MoreHorizontal,
  Package,
  Plus,
  Search,
  Settings2,
  ShoppingBag,
  Users,
} from 'lucide-react'
import { getApiBaseUrl, getServiceStatus } from './services/api'

const products = [
  { name: 'Workspace Starter', category: 'Workspace', price: '$24.00', stock: 128, initials: 'WS', tone: 'violet', status: 'In stock' },
  { name: 'Analytics Pro', category: 'Insights', price: '$48.00', stock: 76, initials: 'AP', tone: 'orange', status: 'In stock' },
  { name: 'Team Seat', category: 'Subscription', price: '$12.00', stock: 0, initials: 'TS', tone: 'blue', status: 'Out of stock' },
  { name: 'Cloud Storage', category: 'Infrastructure', price: '$8.00', stock: 312, initials: 'CS', tone: 'green', status: 'In stock' },
]

const navItems = [
  { label: 'Overview', icon: LayoutDashboard, active: true },
  { label: 'Products', icon: Package },
  { label: 'Orders', icon: ShoppingBag, count: '8' },
  { label: 'Customers', icon: Users },
  { label: 'Billing', icon: CreditCard },
]

function App() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [query, setQuery] = useState('')
  const [range, setRange] = useState('Last 30 days')
  const visibleProducts = products.filter((product) =>
    `${product.name} ${product.category}`.toLowerCase().includes(query.toLowerCase()),
  )
  const apiBaseUrl = getApiBaseUrl()
  const serviceStatus = getServiceStatus()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="Test Platform home">
          <span className="brand-mark"><Command size={19} strokeWidth={2.5} /></span>
          <span>test<span className="brand-light">platform</span></span>
        </a>
        <div className="workspace-switcher">
          <span className="workspace-avatar">T</span>
          <span className="workspace-copy"><strong>Test workspace</strong><small>Free plan</small></span>
          <ChevronDown size={15} />
        </div>
        <div className="nav-caption">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon, count }) => (
            <button key={label} className={`nav-item ${activeNav === label ? 'selected' : ''}`} onClick={() => setActiveNav(label)}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>{count && <span className="nav-count">{count}</span>}
            </button>
          ))}
        </nav>
        <div className="nav-caption tools-caption">PREFERENCES</div>
        <nav className="main-nav" aria-label="Preferences">
          <button className={`nav-item ${activeNav === 'Settings' ? 'selected' : ''}`} onClick={() => setActiveNav('Settings')}><Settings2 size={17} /><span>Settings</span></button>
          <button className={`nav-item ${activeNav === 'Help & support' ? 'selected' : ''}`} onClick={() => setActiveNav('Help & support')}><CircleHelp size={17} /><span>Help &amp; support</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><Activity size={16} /></div><strong>Need a hand?</strong><p>Visit the docs to get started with your workspace.</p><a href="https://github.com/saurav12345/Test-Repo1" target="_blank" rel="noreferrer">Explore docs <ArrowRight size={13} /></a></div>
          <button className="profile"><span className="profile-avatar">S</span><span className="profile-copy"><strong>Saurav</strong><small>Workspace admin</small></span><MoreHorizontal size={18} /></button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{activeNav}</strong></div>
          <div className="topbar-actions"><div className="status-chip"><span className="status-dot" />All systems operational</div><button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="top-avatar">S</div></div>
        </header>
        <div className="content-wrap">
          <section className="welcome-row">
            <div><div className="eyebrow"><span className="eyebrow-line" />MONDAY, OCTOBER 21, 2024</div><h1>Good morning, Saurav <span className="wave">✳</span></h1><p className="subtitle">Here’s what’s happening with your workspace today.</p></div>
            <button className="primary-button"><Plus size={16} /> Create new</button>
          </section>

          <section className="metrics-grid" aria-label="Workspace metrics">
            <MetricCard title="Total revenue" value="$24,580" change="12.8%" direction="up" icon={<CreditCard size={17} />} detail="vs. previous 30 days" chart="revenue" />
            <MetricCard title="Active customers" value="1,248" change="8.2%" direction="up" icon={<Users size={17} />} detail="vs. previous 30 days" chart="customers" />
            <MetricCard title="Total orders" value="384" change="3.1%" direction="down" icon={<ShoppingBag size={17} />} detail="vs. previous 30 days" chart="orders" />
            <MetricCard title="Products" value="42" change="6 new" direction="up" icon={<Boxes size={17} />} detail="added this month" chart="products" />
          </section>

          <section className="content-grid">
            <div className="panel revenue-panel">
              <div className="panel-header"><div><div className="panel-title">Revenue overview</div><div className="panel-subtitle">Track how your workspace is performing</div></div><button className="select-button" onClick={() => setRange(range === 'Last 30 days' ? 'Last 7 days' : 'Last 30 days')}>{range}<ChevronDown size={14} /></button></div>
              <div className="chart-summary"><strong>$24,580.00</strong><span className="positive"><ArrowUpRight size={15} />12.8%</span><small>compared to $21,780.00 last period</small></div>
              <div className="chart-wrap"><div className="chart-y-labels"><span>$8k</span><span>$6k</span><span>$4k</span><span>$2k</span><span>$0</span></div><div className="chart-area"><div className="gridline g1" /><div className="gridline g2" /><div className="gridline g3" /><div className="gridline g4" /><svg viewBox="0 0 720 190" preserveAspectRatio="none" role="img" aria-label="Revenue increased over the past month"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#7667e8" stopOpacity=".19" /><stop offset="100%" stopColor="#7667e8" stopOpacity="0" /></linearGradient></defs><path d="M0 148 C28 142 30 157 58 143 S94 120 115 131 S150 145 174 116 S204 126 230 104 S262 110 288 98 S318 118 346 89 S380 101 405 78 S437 91 462 67 S495 86 520 64 S550 76 577 53 S610 67 636 41 S670 58 690 31 S708 43 720 23 L720 190 L0 190 Z" fill="url(#fill)" /><path d="M0 148 C28 142 30 157 58 143 S94 120 115 131 S150 145 174 116 S204 126 230 104 S262 110 288 98 S318 118 346 89 S380 101 405 78 S437 91 462 67 S495 86 520 64 S550 76 577 53 S610 67 636 41 S670 58 690 31 S708 43 720 23" fill="none" stroke="#7667e8" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /><circle cx="577" cy="53" r="4" fill="#fff" stroke="#7667e8" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg><div className="chart-x-labels"><span>Sep 22</span><span>Sep 27</span><span>Oct 02</span><span>Oct 07</span><span>Oct 12</span><span>Oct 17</span><span>Oct 21</span></div></div></div>
            </div>
            <div className="panel activity-panel"><div className="panel-header"><div><div className="panel-title">Recent activity</div><div className="panel-subtitle">Latest updates from your workspace</div></div><button className="more-button" aria-label="More activity options"><MoreHorizontal size={19} /></button></div><div className="activity-list"><ActivityItem color="purple" icon={<ShoppingBag size={14} />} title="New order received" detail="Order #ORD-2841 · $248.00" time="2 min ago" /><ActivityItem color="green" icon={<Users size={14} />} title="New customer joined" detail="Olivia Rhye joined your workspace" time="18 min ago" /><ActivityItem color="orange" icon={<Package size={14} />} title="Product updated" detail="Analytics Pro · Price changed" time="1 hour ago" /><ActivityItem color="blue" icon={<CreditCard size={14} />} title="Payment successful" detail="Invoice #INV-0932 · $1,200.00" time="3 hours ago" /></div><button className="text-link">View all activity <ArrowRight size={14} /></button></div>
          </section>

          <section className="panel products-panel"><div className="panel-header products-header"><div><div className="panel-title">Top products</div><div className="panel-subtitle">A quick look at your product catalog</div></div><div className="table-actions"><label className="search-box"><Search size={15} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products" /></label><button className="outline-button">View all <ArrowRight size={14} /></button></div></div><div className="table-scroll"><table><thead><tr><th>PRODUCT</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th aria-label="Actions" /></tr></thead><tbody>{visibleProducts.map((product) => <tr key={product.name}><td><div className="product-cell"><span className={`product-icon ${product.tone}`}>{product.initials}</span><span><strong>{product.name}</strong><small>{product.category}</small></span></div></td><td className="price-cell">{product.price}<small> / unit</small></td><td>{product.stock > 0 ? product.stock : <span className="muted">—</span>}</td><td><span className={`product-status ${product.stock > 0 ? 'available' : 'unavailable'}`}><span />{product.status}</span></td><td><button className="row-more" aria-label={`More options for ${product.name}`}><MoreHorizontal size={17} /></button></td></tr>)}</tbody></table>{visibleProducts.length === 0 && <div className="empty-state">No products match “{query}”.</div>}</div><div className="table-footer"><span>Showing <strong>{visibleProducts.length}</strong> of <strong>{products.length}</strong> products</span><button className="pagination-button" aria-label="Next page"><ArrowRight size={15} /></button></div></section>

          <footer className="service-footer"><span><Database size={14} />Frontend service</span><span className="footer-separator">·</span><span>API base <code>{apiBaseUrl}</code></span><span className="service-state"><span className={serviceStatus === 'configured' ? 'status-dot' : 'status-dot demo'} />{serviceStatus === 'configured' ? 'Integration configured' : 'Demo data active'}</span><a href="https://github.com/saurav12345/Test-Repo1" target="_blank" rel="noreferrer" aria-label="Open repository"><ExternalLink size={13} /></a></footer>
        </div>
      </main>
    </div>
  )
}

function MetricCard({ title, value, change, direction, icon, detail, chart }: { title: string; value: string; change: string; direction: 'up' | 'down'; icon: React.ReactNode; detail: string; chart: string }) {
  const points: Record<string, string> = { revenue: '0,31 12,25 24,28 36,15 48,20 60,7 72,11 84,1', customers: '0,27 12,29 24,19 36,24 48,11 60,14 72,3 84,7', orders: '0,9 12,15 24,11 36,20 48,16 60,26 72,22 84,31', products: '0,30 12,21 24,24 36,12 48,17 60,8 72,13 84,1' }
  return <article className="metric-card"><div className="metric-top"><span className="metric-icon">{icon}</span><button className="metric-menu" aria-label={`${title} options`}><MoreHorizontal size={17} /></button></div><div className="metric-label">{title}</div><div className="metric-bottom"><div><strong className="metric-value">{value}</strong><div className="metric-change-row"><span className={`metric-change ${direction}`} >{direction === 'up' ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}{change}</span><span className="metric-detail">{detail}</span></div></div><svg className={`sparkline ${direction}`} viewBox="0 0 84 34" aria-hidden="true"><polyline points={points[chart]} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></div></article>
}

function ActivityItem({ color, icon, title, detail, time }: { color: string; icon: React.ReactNode; title: string; detail: string; time: string }) {
  return <div className="activity-item"><span className={`activity-icon ${color}`}>{icon}</span><div className="activity-copy"><strong>{title}</strong><span>{detail}</span></div><time>{time}</time></div>
}

export default App
