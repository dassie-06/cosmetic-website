import { useState, useEffect } from 'react'
import { products as initialProducts } from '../data'
import type { Page, Product } from '../types'

interface AdminPageProps {
  onNavigate: (p: Page) => void
}

type AdminTab = 'overview' | 'products' | 'services'

interface ServiceItem {
  id: number
  title: string
  category: string
  price: string
  status: 'Active' | 'Draft'
}

const initialServices: ServiceItem[] = [
  { id: 1, title: 'Personalised Skin Analysis', category: 'Consultation', price: 'Free', status: 'Active' },
  { id: 2, title: 'Routine Building Session', category: 'Consultation', price: '$0', status: 'Active' },
  { id: 3, title: 'Curated Starter Kit', category: 'Product Bundle', price: 'From $55', status: 'Active' },
  { id: 4, title: 'Monthly Subscription Box', category: 'Subscription', price: '$39 / mo', status: 'Draft' },
  { id: 5, title: 'Gift Wrapping & Custom Note', category: 'Add-on', price: '$5', status: 'Active' },
  { id: 6, title: 'Brand Partnership', category: 'B2B', price: 'Custom', status: 'Draft' },
]

const emptyProduct: Omit<Product, 'id'> = {
  name: '', brand: '', price: 0, category: 'Cleanser', skinTypes: [], image: '', description: '',
}

const CATEGORIES = ['Cleanser', 'Toner', 'Essence', 'Serum', 'Ampoule', 'Moisturiser', 'Mask']

function StatCard({ label, value, sub, color }: { label: string; value: string | number; sub?: string; color: string }) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-[#f0d5df]">
      <p className="text-xs uppercase tracking-widest text-[#9a7080] font-medium mb-3">{label}</p>
      <p className={`font-['Playfair_Display'] text-3xl font-semibold ${color}`}>{value}</p>
      {sub && <p className="text-xs text-[#b89098] mt-1">{sub}</p>}
    </div>
  )
}

export default function AdminPage({ onNavigate }: AdminPageProps) {
  const [tab, setTab] = useState<AdminTab>('overview')
  const [products, setProducts] = useState<Product[]>(() => {
    const savedProducts = localStorage.getItem("softeraglow_products");
    return savedProducts
    ? JSON.parse(savedProducts)
    : initialProducts;
  })
  const [services, setServices] = useState<ServiceItem[]>(() => {
    const savedServices = localStorage.getItem("softeraglow_services");
    return savedServices
    ? JSON.parse(savedServices)
    : initialServices;
  })

  // Product modal state
  const [productModal, setProductModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data: Omit<Product, 'id'> & { id?: number } }>({
    open: false, mode: 'add', data: { ...emptyProduct },
  })
  useEffect(() => {
  localStorage.setItem(
    "softeraglow_products",
    JSON.stringify(products)
  );
}, [products]);

  // Service modal state
  const [serviceModal, setServiceModal] = useState<{ open: boolean; mode: 'add' | 'edit'; data: Partial<ServiceItem> & { id?: number } }>({
    open: false, mode: 'add', data: {},
  })
  useEffect(() => {
  localStorage.setItem(
    "softeraglow_services",
    JSON.stringify(services)
  )
}, [services]);

  const [deleteConfirm, setDeleteConfirm] = useState<{ type: 'product' | 'service'; id: number } | null>(null)

  // ── Product CRUD ──────────────────────────────────────────────────────────

  const openAddProduct = () => setProductModal({ open: true, mode: 'add', data: { ...emptyProduct } })
  const openEditProduct = (p: Product) => setProductModal({ open: true, mode: 'edit', data: { ...p } })
  const saveProduct = () => {
    const d = productModal.data
    if (!d.name || !d.brand) return
    if (productModal.mode === 'add') {
      setProducts(prev => [...prev, { ...d, id: Date.now() } as Product])
    } else {
      setProducts(prev => prev.map(p => p.id === d.id ? { ...d } as Product : p))
    }
    setProductModal(m => ({ ...m, open: false }))
  }
  const deleteProduct = (id: number) => { setProducts(prev => prev.filter(p => p.id !== id)); setDeleteConfirm(null) }

  // ── Service CRUD ──────────────────────────────────────────────────────────

  const openAddService = () => setServiceModal({ open: true, mode: 'add', data: { title: '', category: '', price: '', status: 'Active' } })
  const openEditService = (s: ServiceItem) => setServiceModal({ open: true, mode: 'edit', data: { ...s } })
  const saveService = () => {
    const d = serviceModal.data
    if (!d.title) return
    if (serviceModal.mode === 'add') {
      setServices(prev => [...prev, { id: Date.now(), title: d.title!, category: d.category || '', price: d.price || '', status: (d.status as 'Active' | 'Draft') || 'Draft' }])
    } else {
      setServices(prev => prev.map(s => s.id === d.id ? { ...s, ...d } as ServiceItem : s))
    }
    setServiceModal(m => ({ ...m, open: false }))
  }
  const deleteService = (id: number) => { setServices(prev => prev.filter(s => s.id !== id)); setDeleteConfirm(null) }

  const tabs: { key: AdminTab; label: string }[] = [
    { key: 'overview', label: 'Overview' },
    { key: 'products', label: 'Products' },
    { key: 'services', label: 'Services' },
  ]

  return (
    <div className="min-h-screen bg-[#fff8f8]">
      {/* Admin header */}
      <div className="bg-white border-b border-[#f0d5df] px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="font-['Playfair_Display'] text-xl font-semibold text-[#2d1a1a]">Admin Dashboard</h1>
          <p className="text-xs text-[#9a7080]">Softéra Glow — Management Portal</p>
        </div>
        <button onClick={() => onNavigate('home')} className="text-sm text-[#9a7080] hover:text-[#d4607a] transition-colors font-medium flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9 2.5L4 7l5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          Back to site
        </button>
      </div>

      {/* Tab bar */}
      <div className="bg-white border-b border-[#f0d5df] px-6">
        <div className="flex gap-1">
          {tabs.map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`px-5 py-3.5 text-sm font-medium border-b-2 transition-colors ${tab === t.key ? 'border-[#e8a0b4] text-[#d4607a]' : 'border-transparent text-[#9a7080] hover:text-[#2d1a1a]'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="site-container px-6 py-10">

        {/* ── Overview tab ── */}
        {tab === 'overview' && (
          <div className="flex flex-col gap-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total products" value={products.length} sub="across all categories" color="text-[#d4607a]" />
              <StatCard label="Active services" value={services.filter(s => s.status === 'Active').length} sub={`${services.length} total`} color="text-[#5070c0]" />
              <StatCard label="Categories" value={CATEGORIES.length} color="text-[#3a803a]" />
              <StatCard label="Brands" value={[...new Set(products.map(p => p.brand))].length} sub="Korean brands" color="text-[#9a7080]" />
            </div>

            {/* Quick actions */}
            <div className="bg-white rounded-2xl border border-[#f0d5df] p-6">
              <h2 className="font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a] mb-5">Quick actions</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { label: 'Add product', action: () => { setTab('products'); openAddProduct() } },
                  { label: 'Add service', action: () => { setTab('services'); openAddService() } },
                  { label: 'View shop', action: () => onNavigate('shop') },
                  { label: 'View services', action: () => onNavigate('services') },
                ].map(a => (
                  <button key={a.label} onClick={a.action} className="py-3 bg-[#fce8ef] text-[#d4607a] text-sm font-medium rounded-xl hover:bg-[#e8a0b4] hover:text-white transition-colors">
                    {a.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent products */}
            <div className="bg-white rounded-2xl border border-[#f0d5df] p-6">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a]">Recent products</h2>
                <button onClick={() => setTab('products')} className="text-xs text-[#d4607a] hover:underline">View all</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#f0d5df]">
                      {['Product', 'Brand', 'Category', 'Price'].map(h => (
                        <th key={h} className="text-left text-xs text-[#9a7080] uppercase tracking-wider pb-3 font-medium pr-4">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {products.slice(0, 5).map(p => (
                      <tr key={p.id} className="border-b border-[#f0d5df]/50 last:border-0">
                        <td className="py-3 pr-4 text-[#2d1a1a] font-medium truncate max-w-[180px]">{p.name}</td>
                        <td className="py-3 pr-4 text-[#9a7080]">{p.brand}</td>
                        <td className="py-3 pr-4"><span className="bg-[#fce8ef] text-[#d4607a] text-xs px-2 py-0.5 rounded-full">{p.category}</span></td>
                        <td className="py-3 text-[#2d1a1a] font-medium">${p.price}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── Products tab ── */}
        {tab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-['Playfair_Display'] text-2xl font-medium text-[#2d1a1a]">Products</h2>
                <p className="text-xs text-[#9a7080] mt-0.5">{products.length} items</p>
              </div>
              <button onClick={openAddProduct} className="px-5 py-2.5 bg-[#e8a0b4] text-white text-sm font-medium rounded-full hover:bg-[#d4607a] transition-colors">
                + Add product
              </button>
            </div>
            <div className="bg-white rounded-2xl border border-[#f0d5df] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#fff8f8]">
                    <tr>
                      {['Product', 'Brand', 'Category', 'Price', 'Skin types', 'Actions'].map(h => (
                        <th key={h} className="text-left text-xs text-[#9a7080] uppercase tracking-wider px-5 py-3.5 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p, i) => (
                      <tr key={p.id} className={`border-t border-[#f0d5df] ${i % 2 === 0 ? '' : 'bg-[#fff8f8]/50'}`}>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-[#fce8ef]" />
                            <span className="text-[#2d1a1a] font-medium text-xs leading-tight max-w-[160px]">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-[#9a7080] text-xs">{p.brand}</td>
                        <td className="px-5 py-3.5"><span className="bg-[#fce8ef] text-[#d4607a] text-xs px-2 py-0.5 rounded-full">{p.category}</span></td>
                        <td className="px-5 py-3.5 text-[#2d1a1a] font-semibold">${p.price}</td>
                        <td className="px-5 py-3.5 text-[#9a7080] text-xs">{p.skinTypes.join(', ')}</td>
                        <td className="px-5 py-3.5">
                          <div className="flex gap-2">
                            <button onClick={() => openEditProduct(p)} className="px-3 py-1 bg-[#fce8ef] text-[#d4607a] text-xs font-medium rounded-full hover:bg-[#e8a0b4] hover:text-white transition-colors">Edit</button>
                            <button onClick={() => setDeleteConfirm({ type: 'product', id: p.id })} className="px-3 py-1 bg-red-50 text-red-400 text-xs font-medium rounded-full hover:bg-red-100 transition-colors">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── Services tab ── */}
        {tab === 'services' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-['Playfair_Display'] text-2xl font-medium text-[#2d1a1a]">Services</h2>
                <p className="text-xs text-[#9a7080] mt-0.5">{services.length} items</p>
              </div>
              <button onClick={openAddService} className="px-5 py-2.5 bg-[#e8a0b4] text-white text-sm font-medium rounded-full hover:bg-[#d4607a] transition-colors">
                + Add service
              </button>
            </div>
            <div className="bg-white rounded-2xl border border-[#f0d5df] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-[#fff8f8]">
                    <tr>
                      {['Title', 'Category', 'Price', 'Status', 'Actions'].map(h => (
                        <th key={h} className="text-left text-xs text-[#9a7080] uppercase tracking-wider px-5 py-3.5 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {services.map((s, i) => (
                      <tr key={s.id} className={`border-t border-[#f0d5df] ${i % 2 === 0 ? '' : 'bg-[#fff8f8]/50'}`}>
                        <td className="px-5 py-3.5 text-[#2d1a1a] font-medium">{s.title}</td>
                        <td className="px-5 py-3.5 text-[#9a7080] text-xs">{s.category}</td>
                        <td className="px-5 py-3.5 text-[#2d1a1a] font-semibold">{s.price}</td>
                        <td className="px-5 py-3.5">
                          <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${s.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                            {s.status}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex gap-2">
                            <button onClick={() => openEditService(s)} className="px-3 py-1 bg-[#fce8ef] text-[#d4607a] text-xs font-medium rounded-full hover:bg-[#e8a0b4] hover:text-white transition-colors">Edit</button>
                            <button onClick={() => setDeleteConfirm({ type: 'service', id: s.id })} className="px-3 py-1 bg-red-50 text-red-400 text-xs font-medium rounded-full hover:bg-red-100 transition-colors">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Product modal ── */}
      {productModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl border border-[#f0d5df] shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-5 border-b border-[#f0d5df] flex items-center justify-between">
              <h3 className="font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a]">
                {productModal.mode === 'add' ? 'Add product' : 'Edit product'}
              </h3>
              <button onClick={() => setProductModal(m => ({ ...m, open: false }))} className="text-[#9a7080] hover:text-[#d4607a] transition-colors">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5l-10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </div>
            <div className="px-6 py-5 flex flex-col gap-4">
              {([
                ['name', 'Product name', 'text'],
                ['brand', 'Brand', 'text'],
                ['price', 'Price (USD)', 'number'],
                ['image', 'Image URL', 'text'],
                ['description', 'Description', 'text'],
              ] as [keyof typeof emptyProduct, string, string][]).map(([key, label, type]) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-[#5c2d3a] mb-1.5 uppercase tracking-wider">{label}</label>
                  <input
                    type={type}
                    value={(productModal.data as Record<string, unknown>)[key] as string}
                    onChange={e => setProductModal(m => ({ ...m, data: { ...m.data, [key]: type === 'number' ? Number(e.target.value) : e.target.value } }))}
                    className="w-full px-4 py-2.5 bg-[#fff8f8] border border-[#f0d5df] rounded-xl text-sm text-[#2d1a1a] focus:outline-none focus:border-[#e8a0b4] focus:ring-2 focus:ring-[#e8a0b4]/30 transition"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-[#5c2d3a] mb-1.5 uppercase tracking-wider">Category</label>
                <select
                  value={productModal.data.category}
                  onChange={e => setProductModal(m => ({ ...m, data: { ...m.data, category: e.target.value } }))}
                  className="w-full px-4 py-2.5 bg-[#fff8f8] border border-[#f0d5df] rounded-xl text-sm text-[#2d1a1a] focus:outline-none focus:border-[#e8a0b4] transition"
                >
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="px-6 py-5 border-t border-[#f0d5df] flex justify-end gap-3">
              <button onClick={() => setProductModal(m => ({ ...m, open: false }))} className="px-5 py-2.5 text-sm text-[#9a7080] hover:text-[#2d1a1a] transition-colors font-medium">Cancel</button>
              <button onClick={saveProduct} className="px-5 py-2.5 bg-[#e8a0b4] text-white text-sm font-medium rounded-full hover:bg-[#d4607a] transition-colors">
                {productModal.mode === 'add' ? 'Add product' : 'Save changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Service modal ── */}
      {serviceModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl border border-[#f0d5df] shadow-xl w-full max-w-md">
            <div className="px-6 py-5 border-b border-[#f0d5df] flex items-center justify-between">
              <h3 className="font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a]">
                {serviceModal.mode === 'add' ? 'Add service' : 'Edit service'}
              </h3>
              <button onClick={() => setServiceModal(m => ({ ...m, open: false }))} className="text-[#9a7080] hover:text-[#d4607a] transition-colors">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5l-10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              </button>
            </div>
            <div className="px-6 py-5 flex flex-col gap-4">
              {([['title', 'Title'], ['category', 'Category'], ['price', 'Price']] as [keyof ServiceItem, string][]).map(([key, label]) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-[#5c2d3a] mb-1.5 uppercase tracking-wider">{label}</label>
                  <input
                    type="text"
                    value={(serviceModal.data as Record<string, unknown>)[key] as string || ''}
                    onChange={e => setServiceModal(m => ({ ...m, data: { ...m.data, [key]: e.target.value } }))}
                    className="w-full px-4 py-2.5 bg-[#fff8f8] border border-[#f0d5df] rounded-xl text-sm text-[#2d1a1a] focus:outline-none focus:border-[#e8a0b4] focus:ring-2 focus:ring-[#e8a0b4]/30 transition"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-[#5c2d3a] mb-1.5 uppercase tracking-wider">Status</label>
                <select
                  value={serviceModal.data.status || 'Draft'}
                  onChange={e => setServiceModal(m => ({ ...m, data: { ...m.data, status: e.target.value as 'Active' | 'Draft' } }))}
                  className="w-full px-4 py-2.5 bg-[#fff8f8] border border-[#f0d5df] rounded-xl text-sm text-[#2d1a1a] focus:outline-none focus:border-[#e8a0b4] transition"
                >
                  <option>Active</option>
                  <option>Draft</option>
                </select>
              </div>
            </div>
            <div className="px-6 py-5 border-t border-[#f0d5df] flex justify-end gap-3">
              <button onClick={() => setServiceModal(m => ({ ...m, open: false }))} className="px-5 py-2.5 text-sm text-[#9a7080] hover:text-[#2d1a1a] transition-colors font-medium">Cancel</button>
              <button onClick={saveService} className="px-5 py-2.5 bg-[#e8a0b4] text-white text-sm font-medium rounded-full hover:bg-[#d4607a] transition-colors">
                {serviceModal.mode === 'add' ? 'Add service' : 'Save changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Delete confirm modal ── */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4">
          <div className="bg-white rounded-2xl border border-[#f0d5df] shadow-xl w-full max-w-sm p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 8v4M11 14.5v.5" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round"/><circle cx="11" cy="11" r="9" stroke="#ef4444" strokeWidth="1.5"/></svg>
            </div>
            <h3 className="font-['Playfair_Display'] text-lg font-medium text-[#2d1a1a] mb-2">Delete {deleteConfirm.type}?</h3>
            <p className="text-sm text-[#9a7080] mb-6">This action cannot be undone.</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => setDeleteConfirm(null)} className="px-5 py-2.5 text-sm text-[#9a7080] border border-[#f0d5df] rounded-full hover:border-[#e8a0b4] transition-colors font-medium">Cancel</button>
              <button
                onClick={() => deleteConfirm.type === 'product' ? deleteProduct(deleteConfirm.id) : deleteService(deleteConfirm.id)}
                className="px-5 py-2.5 bg-red-400 text-white text-sm font-medium rounded-full hover:bg-red-500 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
