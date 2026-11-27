import { useState } from 'react'
import { ALL_PRODUCTS, CATEGORIES } from '../../data/catalogData'
import { Icon } from '../../components/ui'
import { useStore } from '../../context/StoreContext'

export default function AdminProductsPage() {
  const { showToast } = useStore()
  const [products, setProducts] = useState(ALL_PRODUCTS)
  const [search, setSearch] = useState('')
  const [selectedCat, setSelectedCat] = useState('all')
  const [showAddModal, setShowAddModal] = useState(false)

  // New product form state
  const [newProd, setNewProd] = useState({
    name: '',
    category: 'Fresh Fruits',
    price: 150,
    mrp: 180,
    weight: '1 kg Box',
    stock: 45,
  })

  const filtered = products.filter((p) => {
    if (selectedCat !== 'all' && p.categorySlug !== selectedCat) return false
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  const handleAddProduct = (e) => {
    e.preventDefault()
    if (!newProd.name) return
    const id = newProd.name.toLowerCase().replace(/\s+/g, '-')
    const created = {
      id,
      slug: id,
      name: newProd.name,
      category: newProd.category,
      categorySlug: newProd.category.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      price: Number(newProd.price),
      mrp: Number(newProd.mrp),
      weight: newProd.weight,
      rating: 5.0,
      reviewsCount: 1,
      inStock: true,
      image: '/images/stitch/stitch-2c73aad21928.jpg',
      description: 'Fresh farm harvest item.',
    }
    setProducts([created, ...products])
    setShowAddModal(false)
    showToast(`Added ${newProd.name} to produce catalog!`)
  }

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id))
    showToast('Produce item removed from catalog', 'info')
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-headline-lg text-headline-lg font-bold text-primary tracking-tight">
            Product & Harvest Inventory
          </h1>
          <p className="font-body-md text-on-surface-variant mt-1">
            Manage live catalog produce, inventory stock, and pricing.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-primary hover:bg-primary-container text-on-primary px-5 py-2.5 rounded-xl font-label-md font-semibold inline-flex items-center gap-2 transition-all shadow-sm"
        >
          <Icon name="add" size={18} className="text-secondary-fixed" />
          <span>Add New Harvest</span>
        </button>
      </div>

      {/* Search & Filters */}
      <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm border border-surface-container/60 flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Icon
            name="search"
            size={20}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search produce by name..."
            className="w-full bg-surface-container-low pl-10 pr-4 py-2.5 rounded-xl text-body-sm focus:outline-none focus:ring-1 focus:ring-primary border border-surface-container"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-label-sm text-on-surface-variant">Category:</span>
          <select
            value={selectedCat}
            onChange={(e) => setSelectedCat(e.target.value)}
            className="bg-surface-container-low text-on-surface text-label-sm font-medium px-3 py-2 rounded-xl border border-surface-container"
          >
            <option value="all">All Departments</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-surface-container/60 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-body-sm">
            <thead className="bg-surface-container-low border-b border-surface-container text-label-sm text-outline font-semibold">
              <tr>
                <th className="py-3.5 px-4">Produce</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Unit Weight</th>
                <th className="py-3.5 px-4">Price / MRP</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-surface-container-low/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-11 h-11 rounded-lg object-cover bg-surface-container shrink-0"
                      />
                      <div>
                        <span className="font-title-md font-semibold text-primary block leading-tight">
                          {item.name}
                        </span>
                        <span className="text-label-sm text-on-surface-variant">
                          Rating: {item.rating}★
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-on-surface-variant">{item.category}</td>
                  <td className="py-3.5 px-4 text-on-surface font-medium">{item.weight}</td>
                  <td className="py-3.5 px-4">
                    <strong className="text-primary font-bold">₹{item.price}</strong>
                    {item.mrp && (
                      <span className="text-outline text-label-sm line-through ml-1.5">
                        ₹{item.mrp}
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-fixed text-[11px] font-bold">
                      {item.inStock ? 'In Stock' : 'Low Stock'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 rounded-lg text-outline hover:text-error hover:bg-error-container/30 transition-colors"
                      title="Delete Product"
                    >
                      <Icon name="delete" size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/40 backdrop-blur-sm">
          <form
            onSubmit={handleAddProduct}
            className="bg-surface-container-lowest rounded-2xl p-6 max-w-md w-full shadow-2xl border border-surface-container space-y-4"
          >
            <div className="flex items-center justify-between pb-2 border-b border-surface-container">
              <h3 className="font-title-md font-bold text-primary">Add New Produce</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-outline hover:text-on-surface"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-label-sm font-semibold text-on-surface block mb-1">
                  Produce Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Organic Strawberries"
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                  className="w-full bg-surface-container-low p-2.5 rounded-xl border border-surface-container text-body-sm"
                />
              </div>

              <div>
                <label className="text-label-sm font-semibold text-on-surface block mb-1">
                  Department
                </label>
                <select
                  value={newProd.category}
                  onChange={(e) => setNewProd({ ...newProd, category: e.target.value })}
                  className="w-full bg-surface-container-low p-2.5 rounded-xl border border-surface-container text-body-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-label-sm font-semibold text-on-surface block mb-1">
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    required
                    value={newProd.price}
                    onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                    className="w-full bg-surface-container-low p-2.5 rounded-xl border border-surface-container text-body-sm"
                  />
                </div>
                <div>
                  <label className="text-label-sm font-semibold text-on-surface block mb-1">
                    MRP (₹)
                  </label>
                  <input
                    type="number"
                    value={newProd.mrp}
                    onChange={(e) => setNewProd({ ...newProd, mrp: e.target.value })}
                    className="w-full bg-surface-container-low p-2.5 rounded-xl border border-surface-container text-body-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-label-sm font-semibold text-on-surface block mb-1">
                  Pack Weight
                </label>
                <input
                  type="text"
                  value={newProd.weight}
                  onChange={(e) => setNewProd({ ...newProd, weight: e.target.value })}
                  className="w-full bg-surface-container-low p-2.5 rounded-xl border border-surface-container text-body-sm"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl text-on-surface-variant font-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-primary hover:bg-primary-container text-on-primary px-5 py-2.5 rounded-xl font-label-md font-semibold"
              >
                Save Produce
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
