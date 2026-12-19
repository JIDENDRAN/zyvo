import { useCallback, useEffect, useState } from 'react';
import { Lock, LogOut, Plus, RefreshCw, Shield, Trash2 } from 'lucide-react';
import { zyvoApi } from '../services/api';

const formatINR = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount || 0);

const STORAGE_KEY = 'zyvo_admin_passcode';

export function AdminPortalPage({ onCatalogueChanged }) {
  const [passcode, setPasscode] = useState(() => sessionStorage.getItem(STORAGE_KEY) || '');
  const [inputCode, setInputCode] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('catalogue');
  const [data, setData] = useState(null);

  const [newPiece, setNewPiece] = useState({
    name: '',
    category: 'neckpiece',
    price: '',
    rentalPricePerDay: '',
    finish: 'Antique Gold',
    weight: '90g',
    tags: 'Bridal, Curated',
    description: '',
    featured: true
  });
  const [creating, setCreating] = useState(false);

  const loadOverview = useCallback(async (code) => {
    setLoading(true);
    setError('');
    try {
      const res = await zyvoApi.adminOverview(code);
      setData(res);
      setAuthenticated(true);
      sessionStorage.setItem(STORAGE_KEY, code);
    } catch (err) {
      setError(err.message);
      setAuthenticated(false);
      sessionStorage.removeItem(STORAGE_KEY);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (passcode) {
      loadOverview(passcode);
    }
  }, [passcode, loadOverview]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await zyvoApi.adminLogin(inputCode.trim());
      setPasscode(inputCode.trim());
      await loadOverview(inputCode.trim());
    } catch (err) {
      setError(err.message);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(STORAGE_KEY);
    setPasscode('');
    setInputCode('');
    setAuthenticated(false);
    setData(null);
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await zyvoApi.adminCreateProduct(passcode, newPiece);
      setNewPiece({
        name: '',
        category: 'neckpiece',
        price: '',
        rentalPricePerDay: '',
        finish: 'Antique Gold',
        weight: '90g',
        tags: 'Bridal, Curated',
        description: '',
        featured: true
      });
      await loadOverview(passcode);
      onCatalogueChanged?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleToggleProduct = async (product, field) => {
    try {
      await zyvoApi.adminUpdateProduct(passcode, product.id, { [field]: !product[field] });
      await loadOverview(passcode);
      onCatalogueChanged?.();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await zyvoApi.adminDeleteProduct(passcode, id);
      await loadOverview(passcode);
      onCatalogueChanged?.();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (resource, id, status) => {
    try {
      await zyvoApi.adminUpdateStatus(passcode, resource, id, status);
      await loadOverview(passcode);
    } catch (err) {
      setError(err.message);
    }
  };

  if (!authenticated) {
    return (
      <section className="section">
        <div className="container" style={{ maxWidth: 460 }}>
          <div className="story-card" style={{ textAlign: 'center' }}>
            <div className="trust-icon" style={{ margin: '0 auto 14px', width: 54, height: 54 }}>
              <Shield size={24} />
            </div>
            <span className="section-kicker">Restricted Access</span>
            <h1 className="section-title" style={{ fontSize: '2.2rem' }}>ZYVO Admin Portal</h1>
            <p style={{ fontSize: '0.9rem', marginBottom: 20 }}>
              Enter the studio passcode to manage jewellery inventory, bridal rentals, custom sets, and orders.
            </p>
            <form onSubmit={handleLogin}>
              <input
                type="password"
                className="light-input"
                required
                placeholder="Enter Admin Passcode"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
              />
              <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
                <Lock size={15} /> {loading ? 'Verifying...' : 'Unlock Admin Portal'}
              </button>
            </form>
            {error && <div className="feedback-banner feedback-error">{error}</div>}
          </div>
        </div>
      </section>
    );
  }

  const stats = data?.stats || {};

  return (
    <section className="section" style={{ paddingTop: 40 }}>
      <div className="container">
        <div className="admin-topbar">
          <div>
            <span className="section-kicker">ZYVO Studio Management</span>
            <h1 className="section-title" style={{ fontSize: '2.3rem', marginBottom: 0 }}>
              Admin Portal
            </h1>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn-outline" onClick={() => loadOverview(passcode)}>
              <RefreshCw size={15} /> Refresh
            </button>
            <button type="button" className="btn-primary" onClick={handleLogout}>
              <LogOut size={15} /> Sign Out
            </button>
          </div>
        </div>

        {error && <div className="feedback-banner feedback-error" style={{ marginBottom: 16 }}>{error}</div>}

        <div className="admin-kpi-grid">
          <div className="admin-kpi"><span>Adorn Pieces</span><strong>{stats.products ?? 0}</strong></div>
          <div className="admin-kpi"><span>Rental Bookings</span><strong>{stats.bookings ?? 0}</strong></div>
          <div className="admin-kpi"><span>My Bridal Sets</span><strong>{stats.customSets ?? 0}</strong></div>
          <div className="admin-kpi"><span>Orders</span><strong>{stats.orders ?? 0}</strong></div>
          <div className="admin-kpi"><span>Attire Waitlist</span><strong>{stats.waitlist ?? 0}</strong></div>
          <div className="admin-kpi"><span>Inquiries</span><strong>{stats.inquiries ?? 0}</strong></div>
        </div>

        <div className="category-pills" style={{ marginBottom: 24 }}>
          {[
            { id: 'catalogue', label: 'Catalogue' },
            { id: 'bookings', label: 'Rental Bookings' },
            { id: 'custom-sets', label: 'My Bridal Sets' },
            { id: 'orders', label: 'Orders' },
            { id: 'waitlist', label: 'Attire Waitlist & Inquiries' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`pill-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'catalogue' && (
          <div className="admin-split">
            <form className="story-card" onSubmit={handleCreateProduct}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>
                <Plus size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />
                Add Jewellery Piece
              </h3>
              <input
                type="text"
                className="light-input"
                required
                placeholder="Piece Name"
                value={newPiece.name}
                onChange={(e) => setNewPiece({ ...newPiece, name: e.target.value })}
              />
              <select
                className="light-input"
                value={newPiece.category}
                onChange={(e) => setNewPiece({ ...newPiece, category: e.target.value })}
              >
                <option value="neckpiece">Neckpiece</option>
                <option value="haaram">Haaram</option>
                <option value="bangles">Bangles</option>
                <option value="earrings">Earrings</option>
                <option value="bridal-rental-sets">Bridal Rental Sets</option>
              </select>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input
                  type="number"
                  className="light-input"
                  required
                  placeholder="Buy Price (INR)"
                  value={newPiece.price}
                  onChange={(e) => setNewPiece({ ...newPiece, price: e.target.value })}
                />
                <input
                  type="number"
                  className="light-input"
                  placeholder="Rent / Day (INR)"
                  value={newPiece.rentalPricePerDay}
                  onChange={(e) => setNewPiece({ ...newPiece, rentalPricePerDay: e.target.value })}
                />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input
                  type="text"
                  className="light-input"
                  placeholder="Finish"
                  value={newPiece.finish}
                  onChange={(e) => setNewPiece({ ...newPiece, finish: e.target.value })}
                />
                <input
                  type="text"
                  className="light-input"
                  placeholder="Weight"
                  value={newPiece.weight}
                  onChange={(e) => setNewPiece({ ...newPiece, weight: e.target.value })}
                />
              </div>
              <input
                type="text"
                className="light-input"
                placeholder="Tags (comma-separated)"
                value={newPiece.tags}
                onChange={(e) => setNewPiece({ ...newPiece, tags: e.target.value })}
              />
              <textarea
                rows={2}
                className="light-input"
                placeholder="Description"
                value={newPiece.description}
                onChange={(e) => setNewPiece({ ...newPiece, description: e.target.value })}
              />
              <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={creating}>
                {creating ? 'Adding...' : 'Add to Adorn Catalogue'}
              </button>
            </form>

            <div className="story-card admin-table-wrap">
              <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>All Pieces ({data?.products?.length || 0})</h3>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Piece</th>
                    <th>Category</th>
                    <th>Buy / Rent</th>
                    <th>Featured</th>
                    <th>Stock</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {(data?.products || []).map((p) => (
                    <tr key={p.id}>
                      <td><strong>{p.name}</strong></td>
                      <td>{p.category}</td>
                      <td>{formatINR(p.price)} / {formatINR(p.rentalPricePerDay)}</td>
                      <td>
                        <button
                          type="button"
                          className={`mini-badge ${p.featured ? 'on' : ''}`}
                          onClick={() => handleToggleProduct(p, 'featured')}
                        >
                          {p.featured ? 'Featured' : 'Standard'}
                        </button>
                      </td>
                      <td>
                        <button
                          type="button"
                          className={`mini-badge ${p.inStock ? 'on' : ''}`}
                          onClick={() => handleToggleProduct(p, 'inStock')}
                        >
                          {p.inStock ? 'In Stock' : 'Out'}
                        </button>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id)}
                          aria-label={`Delete ${p.name}`}
                          style={{ border: 'none', background: 'transparent', color: '#A32020' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="story-card admin-table-wrap">
            <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>Bridal Rental Bookings</h3>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>Customer</th>
                  <th>Piece</th>
                  <th>Event Date</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {(data?.bookings || []).map((b) => (
                  <tr key={b.id}>
                    <td><code>{b.id}</code></td>
                    <td>{b.customerName} ({b.customerPhone})</td>
                    <td>{b.productName}</td>
                    <td>{b.startDate} ({b.days}d)</td>
                    <td>{formatINR(b.estimatedTotal)}</td>
                    <td>
                      <select
                        className="light-input"
                        style={{ marginBottom: 0, padding: '6px 10px' }}
                        value={b.status}
                        onChange={(e) => handleStatusChange('bookings', b.id, e.target.value)}
                      >
                        <option value="pending_confirmation">pending_confirmation</option>
                        <option value="confirmed">confirmed</option>
                        <option value="completed">completed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'custom-sets' && (
          <div className="story-card admin-table-wrap">
            <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>Curated My Bridal Sets</h3>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Ref</th>
                  <th>Set Name</th>
                  <th>Customer</th>
                  <th>Mode</th>
                  <th>Pieces</th>
                  <th>Final Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {(data?.customSets || []).map((c) => (
                  <tr key={c.id}>
                    <td><code>{c.id}</code></td>
                    <td><strong>{c.setName}</strong></td>
                    <td>{c.customerName || 'Guest'} {c.customerPhone ? `(${c.customerPhone})` : ''}</td>
                    <td>{c.mode.toUpperCase()}</td>
                    <td>{c.items?.map((i) => i.name).join(', ')}</td>
                    <td>{formatINR(c.finalTotal)}</td>
                    <td>
                      <select
                        className="light-input"
                        style={{ marginBottom: 0, padding: '6px 10px' }}
                        value={c.status}
                        onChange={(e) => handleStatusChange('custom-sets', c.id, e.target.value)}
                      >
                        <option value="curated">curated</option>
                        <option value="styling_scheduled">styling_scheduled</option>
                        <option value="confirmed">confirmed</option>
                        <option value="completed">completed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="story-card admin-table-wrap">
            <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>Bag Orders</h3>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {(data?.orders || []).map((o) => (
                  <tr key={o.id}>
                    <td><code>{o.id}</code></td>
                    <td>{o.customerName} ({o.customerPhone})</td>
                    <td>{o.items?.map((i) => `${i.name} ×${i.quantity}`).join(', ')}</td>
                    <td>{formatINR(o.totalAmount)}</td>
                    <td>
                      <select
                        className="light-input"
                        style={{ marginBottom: 0, padding: '6px 10px' }}
                        value={o.status}
                        onChange={(e) => handleStatusChange('orders', o.id, e.target.value)}
                      >
                        <option value="confirmed_inquiry">confirmed_inquiry</option>
                        <option value="processing">processing</option>
                        <option value="dispatched">dispatched</option>
                        <option value="completed">completed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'waitlist' && (
          <div className="about-grid">
            <div className="story-card admin-table-wrap">
              <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>Attire Early-Access Waitlist</h3>
              <table className="admin-table">
                <thead>
                  <tr><th>Email</th><th>Joined</th></tr>
                </thead>
                <tbody>
                  {(data?.waitlist || []).map((w) => (
                    <tr key={w.id}>
                      <td>{w.email}</td>
                      <td>{new Date(w.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="story-card admin-table-wrap">
              <h3 style={{ fontSize: '1.5rem', marginBottom: 14 }}>Concierge Inquiries</h3>
              <table className="admin-table">
                <thead>
                  <tr><th>Name</th><th>Subject</th><th>Message</th></tr>
                </thead>
                <tbody>
                  {(data?.inquiries || []).map((inq) => (
                    <tr key={inq.id}>
                      <td>{inq.name}<br /><small>{inq.phone || inq.email}</small></td>
                      <td>{inq.subject}</td>
                      <td>{inq.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
