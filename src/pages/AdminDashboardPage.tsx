import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Upload,
  Search
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product, CategoryType } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct
  } = useShop();

  // Search within Watch Catalog
  const [productSearch, setProductSearch] = useState('');

  // Product Add/Edit Modal
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);

  const handleDeleteProduct = async (prod: Product) => {
    const confirmed = window.confirm(`Are you sure you want to delete "${prod.name}" from the catalogue?`);
    if (!confirmed) return;

    try {
      setDeletingProductId(prod.id);
      await deleteProduct(prod.id);
    } catch (err) {
      console.error('Failed to delete timepiece:', err);
      alert('Could not delete timepiece. Please try again.');
    } finally {
      setDeletingProductId(null);
    }
  };

  // Form State for Watch Add / Edit (AED Pricing, No Stock)
  const [formName, setFormName] = useState('');
  const [formBrand, setFormBrand] = useState('VELMIRA');
  const [formCategory, setFormCategory] = useState<CategoryType>("Women's Watches");
  const [formSubcategory, setFormSubcategory] = useState('Swiss Luxury Quartz');
  const [formWatchType, setFormWatchType] = useState('Swiss Made');
  const [formDialColor, setFormDialColor] = useState('White / Gold / Green / Black');
  const [formStrapMaterial, setFormStrapMaterial] = useState('Stainless Steel Link Bracelet');
  const [formCaseMaterial, setFormCaseMaterial] = useState('Brushed Steel • Diamond Bezel');
  const [formPriceAED, setFormPriceAED] = useState<number>(249);
  const [formOriginalPriceAED, setFormOriginalPriceAED] = useState<number>(499);
  const [formSizes, setFormSizes] = useState('Ladies Size');
  const [formColors, setFormColors] = useState('White, Gold, Green, Black');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formIsFeatured, setFormIsFeatured] = useState(true);
  const [formIsNewArrival, setFormIsNewArrival] = useState(true);

  // Cloudinary Live Upload State
  const [isUploadingCloudinary, setIsUploadingCloudinary] = useState(false);
  const [cloudinaryStatus, setCloudinaryStatus] = useState<{ connected: boolean; cloudName: string }>({
    connected: true,
    cloudName: 'ukaw0xz6'
  });
  const [uploadFeedback, setUploadFeedback] = useState<string>('');

  React.useEffect(() => {
    fetch('/api/cloudinary/status')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setCloudinaryStatus({ connected: true, cloudName: data.cloudName || 'ukaw0xz6' });
        }
      })
      .catch(() => {
        setCloudinaryStatus({ connected: true, cloudName: 'ukaw0xz6' });
      });
  }, []);

  const openAddProductModal = () => {
    setEditingProductId(null);
    setFormName('');
    setFormBrand('VELMIRA');
    setFormCategory("Women's Watches");
    setFormSubcategory('Swiss Luxury Quartz');
    setFormWatchType('Swiss Made');
    setFormDialColor('White');
    setFormStrapMaterial('Stainless Steel Link Bracelet');
    setFormCaseMaterial('Brushed Steel');
    setFormPriceAED(249);
    setFormOriginalPriceAED(499);
    setFormSizes('Ladies Size');
    setFormColors('White, Gold');
    setFormImageUrl('/watches/ebel-25mm-silver.jpg');
    setFormDescription('Precision engineered Swiss luxury timepiece with sapphire crystal and signature bracelet.');
    setFormIsFeatured(true);
    setFormIsNewArrival(true);
    setUploadFeedback('');
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (prod: Product) => {
    setEditingProductId(prod.id);
    setFormName(prod.name);
    setFormBrand(prod.brand);
    setFormCategory(prod.category);
    setFormSubcategory(prod.subcategory);
    setFormWatchType(prod.watchType || 'Swiss Made');
    setFormDialColor(prod.dialColor || 'White');
    setFormStrapMaterial(prod.strapMaterial || 'Stainless Steel');
    setFormCaseMaterial(prod.caseMaterial || 'Brushed Steel');
    setFormPriceAED(prod.priceAED || Math.round(prod.discountedPrice / 22.5));
    setFormOriginalPriceAED(prod.originalPriceAED || Math.round(prod.originalPrice / 22.5));
    setFormSizes(prod.sizes.join(', '));
    setFormColors(prod.colors.map(c => c.name).join(', '));
    setFormImageUrl(prod.images[0] || '');
    setFormDescription(prod.description);
    setFormIsFeatured(!!prod.isFeatured);
    setFormIsNewArrival(!!prod.isNewArrival);
    setUploadFeedback('');
    setIsProductModalOpen(true);
  };

  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingCloudinary(true);
    setUploadFeedback('Uploading to Cloudinary CDN...');

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64Data = reader.result as string;
      try {
        const response = await fetch('/api/upload/cloudinary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            image: base64Data,
            folder: 'velmira_watches'
          })
        });

        const data = await response.json();
        if (data.success && data.url) {
          setFormImageUrl(data.url);
          setUploadFeedback(`Uploaded to Cloudinary: ${data.url}`);
        } else {
          setFormImageUrl(base64Data);
          setUploadFeedback('Saved locally (Cloudinary fallback)');
        }
      } catch (err) {
        console.warn('Cloudinary upload error, using local data:', err);
        setFormImageUrl(base64Data);
        setUploadFeedback('Saved image locally');
      } finally {
        setIsUploadingCloudinary(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const resolveColorHex = (name: string): string => {
    const n = name.toLowerCase();
    if (n.includes('gold')) return '#D4AF37';
    if (n.includes('silver')) return '#D9DCE0';
    if (n.includes('white')) return '#F7F7F5';
    if (n.includes('green')) return '#4B6435';
    if (n.includes('blue')) return '#2B5B84';
    if (n.includes('black')) return '#1A1A1A';
    return '#111111';
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsedSizes = formSizes.split(',').map(s => s.trim()).filter(Boolean);
    const parsedColors = formColors
      .split(',')
      .map(c => c.trim())
      .filter(Boolean)
      .map(name => ({
        name,
        hex: resolveColorHex(name)
      }));

    const priceAED = Number(formPriceAED) || 249;
    const originalPriceAED = Number(formOriginalPriceAED) > priceAED
      ? Number(formOriginalPriceAED)
      : Math.round(priceAED * 2);

    const discountedPrice = Math.round(priceAED * 22.5);
    const originalPrice = Math.round(originalPriceAED * 22.5);
    const discountPercentage = Math.round(((originalPriceAED - priceAED) / originalPriceAED) * 100);

    const payload: Partial<Product> = {
      name: formName,
      brand: formBrand,
      category: formCategory,
      subcategory: formSubcategory,
      watchType: formWatchType,
      dialColor: formDialColor,
      strapMaterial: formStrapMaterial,
      caseMaterial: formCaseMaterial,
      priceAED,
      originalPriceAED,
      discountedPrice,
      originalPrice,
      discountPercentage,
      stock: 25,
      sizes: parsedSizes.length > 0 ? parsedSizes : ['Ladies Size'],
      colors: parsedColors.length > 0 ? parsedColors : [{ name: 'Silver', hex: '#D9DCE0' }],
      images: [formImageUrl || '/watches/ebel-25mm-silver.jpg'],
      description: formDescription,
      fabric: `${formCaseMaterial} / ${formStrapMaterial}`,
      fit: 'Integrated Butterfly Clasp',
      occasion: 'Luxury Everyday Wear & Evening Formals',
      care: 'Wipe with soft microfiber cloth after wear.',
      isFeatured: formIsFeatured,
      isNewArrival: formIsNewArrival,
      availability: 'In Stock (Ships in 24 Hours)',
      specifications: {
        'Brand': formBrand,
        'Movement': formWatchType,
        'Dial': formDialColor,
        'Case Material': formCaseMaterial,
        'Strap': formStrapMaterial,
        'Crystal': 'Scratch-Resistant Sapphire Crystal'
      }
    };

    if (editingProductId) {
      await updateProduct(editingProductId, payload);
    } else {
      await addProduct(payload);
    }

    setIsProductModalOpen(false);
  };

  const filteredProductsTable = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.brand.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#111111] pb-16 font-sans">
      {/* Top Admin Navbar */}
      <header className="sticky top-0 z-30 bg-[#FFFFFF] border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="font-serif text-lg tracking-[0.25em] font-bold text-[#111111]">
              VELMIRA
            </span>
            <span className="px-2 py-0.5 border border-neutral-200 text-[#111111] font-mono text-[9px] uppercase tracking-wider">
              Watch Admin
            </span>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 bg-[#F8F9FA] border border-neutral-200 text-neutral-800 text-[10px] font-mono">
              <span className={`w-2 h-2 rounded-full ${cloudinaryStatus.connected ? 'bg-emerald-500' : 'bg-amber-500'} animate-pulse`}></span>
              <span>Cloudinary: {cloudinaryStatus.cloudName}</span>
            </div>

            <Link
              to="/"
              className="text-[#777777] hover:text-[#111111] font-medium transition"
            >
              Public Storefront
            </Link>
            <Link
              to="/watches"
              className="px-3 py-1.5 border border-neutral-900 bg-[#111111] text-white hover:bg-neutral-800 transition tracking-wider text-[11px] uppercase font-semibold"
            >
              All Watches
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Watch Catalog Header & Add Button */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-3.5 h-3.5 text-[#777777] absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search watches by model name, brand, category..."
                value={productSearch}
                onChange={e => setProductSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs border border-neutral-300 bg-white text-[#111111] focus:outline-none focus:border-black"
              />
            </div>

            <button
              onClick={openAddProductModal}
              className="px-5 py-2.5 bg-[#111111] text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 hover:bg-neutral-800 transition"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Watch</span>
            </button>
          </div>

          {/* Watches Table */}
          <div className="bg-[#FFFFFF] border border-neutral-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#F8F8F8] text-[#111111] border-b border-neutral-200 font-semibold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="p-3.5">Watch Model</th>
                    <th className="p-3.5">Category</th>
                    <th className="p-3.5">Colours</th>
                    <th className="p-3.5 text-right">Price (AED)</th>
                    <th className="p-3.5 text-right">Original (AED)</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 font-mono">
                  {filteredProductsTable.map(prod => (
                    <tr key={prod.id} className="hover:bg-[#FBFBFB] transition">
                      <td className="p-3.5 font-sans">
                        <div className="flex items-center space-x-3">
                          <img
                            src={prod.images[0]}
                            alt={prod.name}
                            className="w-10 h-10 object-cover border border-neutral-200 shrink-0 bg-[#F8F8F8]"
                          />
                          <div>
                            <p className="font-medium text-[#111111] line-clamp-1">{prod.name}</p>
                            <div className="flex items-center space-x-2 mt-0.5">
                              <span className="text-[10px] text-[#777777] uppercase tracking-wider">
                                {prod.brand}
                              </span>
                              {prod.isFeatured && (
                                <span className="text-[9px] px-1 bg-black text-white uppercase font-sans">Featured</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5 font-sans text-[#777777]">
                        <span className="px-2 py-0.5 border border-neutral-200 text-[#111111] text-[10px]">
                          {prod.category}
                        </span>
                      </td>
                      <td className="p-3.5 font-sans text-xs text-[#777777]">
                        {prod.colors?.map(c => c.name).join(', ') || prod.dialColor || 'Standard'}
                      </td>
                      <td className="p-3.5 text-right font-bold text-[#111111]">
                        AED {(prod.priceAED || Math.round(prod.discountedPrice / 22.5)).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3.5 text-right text-[#777777] line-through text-[11px]">
                        AED {(prod.originalPriceAED || Math.round(prod.originalPrice / 22.5)).toLocaleString('en-IN')}
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => openEditProductModal(prod)}
                            className="p-1.5 border border-neutral-200 text-[#111111] hover:bg-neutral-100 transition"
                            title="Edit Watch"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteProduct(prod);
                            }}
                            disabled={deletingProductId === prod.id}
                            className="p-1.5 border border-neutral-200 text-red-600 hover:text-white hover:bg-red-600 hover:border-red-600 transition disabled:opacity-50"
                            title={`Delete ${prod.name}`}
                          >
                            {deletingProductId === prod.id ? (
                              <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin block" />
                            ) : (
                              <Trash2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredProductsTable.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-[#777777] font-sans">
                        No watches found. Click "Add New Watch" to add a timepiece.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* WATCH ADD / EDIT MODAL */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white border border-neutral-200 my-8 shadow-xl overflow-hidden">
            <div className="bg-[#111111] text-white p-4 flex items-center justify-between">
              <h3 className="font-serif text-sm font-bold tracking-widest uppercase">
                {editingProductId ? 'Edit Watch' : 'Add New Watch'}
              </h3>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-1 text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 space-y-4 text-xs max-h-[75vh] overflow-y-auto">
              <div>
                <label className="block font-medium text-[#111111] mb-1">Watch Model Name</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={e => setFormName(e.target.value)}
                  placeholder="e.g. GUCCI Ladies Size Diamond Bezel Watch"
                  className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#111111] mb-1">Brand</label>
                  <input
                    type="text"
                    value={formBrand}
                    onChange={e => setFormBrand(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block font-medium text-[#111111] mb-1">Category</label>
                  <select
                    value={formCategory}
                    onChange={e => setFormCategory(e.target.value as CategoryType)}
                    className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black bg-white"
                  >
                    <option value="Women's Watches">Women's Watches</option>
                    <option value="Men's Watches">Men's Watches</option>
                    <option value="Luxury Watches">Luxury Watches</option>
                    <option value="Classic Watches">Classic Watches</option>
                    <option value="Sports Watches">Sports Watches</option>
                    <option value="Minimal Watches">Minimal Watches</option>
                    <option value="Chronograph">Chronograph</option>
                    <option value="Automatic">Automatic</option>
                    <option value="Tourbillon">Tourbillon</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#111111] mb-1">Price (AED)</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={formPriceAED}
                    onChange={e => setFormPriceAED(Number(e.target.value))}
                    placeholder="249"
                    className="w-full px-3 py-2 border border-neutral-300 font-mono focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#111111] mb-1">Original Price (AED)</label>
                  <input
                    type="number"
                    min={1}
                    value={formOriginalPriceAED}
                    onChange={e => setFormOriginalPriceAED(Number(e.target.value))}
                    placeholder="499"
                    className="w-full px-3 py-2 border border-neutral-300 font-mono focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-medium text-[#111111] mb-1">Movement / Type</label>
                  <input
                    type="text"
                    value={formWatchType}
                    onChange={e => setFormWatchType(e.target.value)}
                    placeholder="Swiss Made"
                    className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#111111] mb-1">Dial Color</label>
                  <input
                    type="text"
                    value={formDialColor}
                    onChange={e => setFormDialColor(e.target.value)}
                    placeholder="White / Gold / Green"
                    className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#111111] mb-1">Strap Material</label>
                  <input
                    type="text"
                    value={formStrapMaterial}
                    onChange={e => setFormStrapMaterial(e.target.value)}
                    placeholder="Stainless Steel"
                    className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#111111] mb-1">Case Material</label>
                  <input
                    type="text"
                    value={formCaseMaterial}
                    onChange={e => setFormCaseMaterial(e.target.value)}
                    placeholder="Brushed Steel"
                    className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-[#111111] mb-1">Watch Image URL / Cloudinary CDN</label>
                <input
                  type="text"
                  required
                  value={formImageUrl}
                  onChange={e => setFormImageUrl(e.target.value)}
                  placeholder="/watches/ebel-25mm-silver.jpg"
                  className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black font-mono text-xs"
                />

                {/* Quick Select Vault Photos */}
                <div className="mt-3">
                  <span className="text-[10px] uppercase font-bold text-neutral-500 block mb-1.5">
                    Quick Select Vault Photos:
                  </span>
                  <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                    {[
                      { name: 'EBEL Silver', url: '/watches/ebel-25mm-silver.jpg' },
                      { name: 'EBEL Gold', url: '/watches/ebel-25mm-gold.jpg' },
                      { name: 'GUCCI White', url: '/watches/gucci-ladies-white.jpg' },
                      { name: 'GUCCI Gold', url: '/watches/gucci-ladies-gold.jpg' },
                      { name: 'GUCCI Green', url: '/watches/gucci-ladies-green.jpg' },
                      { name: 'GUCCI Black', url: '/watches/gucci-ladies-black.jpg' },
                      { name: 'Two-Tone White', url: '/watches/gucci-twotone-white.jpg' },
                      { name: 'Two-Tone Gold', url: '/watches/gucci-twotone-gold.jpg' },
                      { name: 'Two-Tone Green', url: '/watches/gucci-twotone-green.jpg' },
                      { name: 'Two-Tone Black', url: '/watches/gucci-twotone-black.jpg' },
                      { name: 'Silver White', url: '/watches/gucci-silver-white.jpg' },
                      { name: 'Silver Blue', url: '/watches/gucci-silver-blue.jpg' },
                      { name: 'Silver Green', url: '/watches/gucci-silver-green.jpg' },
                      { name: 'Silver Black', url: '/watches/gucci-silver-black.jpg' },
                    ].map((preset, pIdx) => (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={() => setFormImageUrl(preset.url)}
                        className={`group relative aspect-square border overflow-hidden transition ${
                          formImageUrl === preset.url
                            ? 'border-black ring-2 ring-black'
                            : 'border-neutral-200 hover:border-black'
                        }`}
                        title={preset.name}
                      >
                        <img
                          src={preset.url}
                          alt={preset.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <label className="cursor-pointer inline-flex items-center space-x-1.5 px-3 py-1.5 border border-neutral-900 bg-[#111111] text-white text-[11px] font-medium hover:bg-neutral-800 transition">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isUploadingCloudinary ? 'Uploading to Cloudinary...' : `Upload to Cloudinary (${cloudinaryStatus.cloudName})`}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isUploadingCloudinary}
                      onChange={handleImageFileUpload}
                      className="hidden"
                    />
                  </label>

                  {isUploadingCloudinary && (
                    <span className="text-[11px] text-amber-600 font-mono flex items-center animate-pulse">
                      Processing upload...
                    </span>
                  )}

                  {formImageUrl && !isUploadingCloudinary && (
                    <span className="text-[10px] text-emerald-700 font-semibold flex items-center">
                      <Check className="w-3 h-3 mr-1" />
                      {formImageUrl.includes('cloudinary.com') ? 'Hosted on Cloudinary CDN' : 'Image Linked'}
                    </span>
                  )}
                </div>

                {uploadFeedback && (
                  <p className="mt-1.5 text-[10px] text-neutral-500 font-mono truncate">
                    {uploadFeedback}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#111111] mb-1">Size (e.g. 25mm, Ladies Size)</label>
                  <input
                    type="text"
                    value={formSizes}
                    onChange={e => setFormSizes(e.target.value)}
                    className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black"
                  />
                </div>
                <div>
                  <label className="block font-medium text-[#111111] mb-1">Colours (comma separated)</label>
                  <input
                    type="text"
                    value={formColors}
                    onChange={e => setFormColors(e.target.value)}
                    placeholder="White, Gold, Green, Black"
                    className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-[#111111] mb-1">Description</label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={e => setFormDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-neutral-300 focus:outline-none focus:border-black"
                />
              </div>

              {/* Toggles: Featured & New Arrival */}
              <div className="flex items-center space-x-6 pt-2">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsFeatured}
                    onChange={e => setFormIsFeatured(e.target.checked)}
                    className="w-4 h-4 text-black focus:ring-0"
                  />
                  <span className="text-xs font-medium text-[#111111]">Mark as Featured Watch</span>
                </label>

                <label className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsNewArrival}
                    onChange={e => setFormIsNewArrival(e.target.checked)}
                    className="w-4 h-4 text-black focus:ring-0"
                  />
                  <span className="text-xs font-medium text-[#111111]">Mark as New Arrival</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-neutral-200">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2 border border-neutral-300 text-[#111111] font-medium hover:bg-neutral-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#111111] text-white font-medium uppercase tracking-wider hover:bg-neutral-800 transition"
                >
                  Save Watch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
