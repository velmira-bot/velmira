import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  Upload,
  Search,
  Image as ImageIcon
} from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { Product, ProductColor, CategoryType } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct
  } = useShop();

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

  // Form State for Watch Add / Edit (AED Pricing, Multiple Photos, Multiple Colours, No Stock)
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
  const [formImages, setFormImages] = useState<string[]>([]);
  const [newImageUrlInput, setNewImageUrlInput] = useState('');
  const [formColorVariants, setFormColorVariants] = useState<ProductColor[]>([
    { name: 'White', hex: '#F7F7F5', image: '' },
    { name: 'Gold', hex: '#D4AF37', image: '' }
  ]);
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

  const resolveColorHex = (name: string): string => {
    const n = name.toLowerCase();
    if (n.includes('gold')) return '#D4AF37';
    if (n.includes('silver')) return '#D9DCE0';
    if (n.includes('white')) return '#F7F7F5';
    if (n.includes('green')) return '#4B6435';
    if (n.includes('blue')) return '#2B5B84';
    if (n.includes('black')) return '#1A1A1A';
    if (n.includes('rose')) return '#B76E79';
    return '#111111';
  };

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
    setFormImages([]);
    setNewImageUrlInput('');
    setFormColorVariants([
      { name: 'White', hex: '#F7F7F5', image: '' },
      { name: 'Gold', hex: '#D4AF37', image: '' }
    ]);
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
    setFormImages(prod.images && prod.images.length > 0 ? prod.images : []);
    setNewImageUrlInput('');
    setFormColorVariants(
      prod.colors && prod.colors.length > 0
        ? prod.colors.map(c => ({ ...c, image: c.image || '' }))
        : [{ name: 'Silver', hex: '#D9DCE0', image: prod.images[0] || '' }]
    );
    setFormDescription(prod.description);
    setFormIsFeatured(!!prod.isFeatured);
    setFormIsNewArrival(!!prod.isNewArrival);
    setUploadFeedback('');
    setIsProductModalOpen(true);
  };

  const uploadSingleFile = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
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
            resolve(data.url);
          } else {
            resolve(base64Data);
          }
        } catch {
          resolve(base64Data);
        }
      };
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  };

  // Multi-photo upload handler
  const handleMultipleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setIsUploadingCloudinary(true);
    setUploadFeedback(`Uploading ${files.length} photo${files.length > 1 ? 's' : ''}...`);

    try {
      const uploadedUrls = await Promise.all(files.map(uploadSingleFile));
      setFormImages(prev => {
        const combined = [...prev];
        uploadedUrls.forEach(url => {
          if (url && !combined.includes(url)) combined.push(url);
        });
        return combined;
      });
      setUploadFeedback(`Added ${uploadedUrls.length} photo${uploadedUrls.length > 1 ? 's' : ''} successfully!`);
    } catch (err) {
      console.error('Image upload error:', err);
      setUploadFeedback('Some images failed to upload.');
    } finally {
      setIsUploadingCloudinary(false);
      e.target.value = '';
    }
  };

  // Dedicated photo upload for a specific colour variant row
  const handleColorVariantImageUpload = async (idx: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingCloudinary(true);
    setUploadFeedback(`Uploading photo for ${formColorVariants[idx]?.name || 'colour'}...`);

    try {
      const url = await uploadSingleFile(file);
      setFormColorVariants(prev =>
        prev.map((c, i) => (i === idx ? { ...c, image: url } : c))
      );
      setFormImages(prev => (prev.includes(url) ? prev : [...prev, url]));
      setUploadFeedback(`Uploaded photo for ${formColorVariants[idx]?.name || 'colour'}!`);
    } catch (err) {
      console.error('Colour photo upload error:', err);
    } finally {
      setIsUploadingCloudinary(false);
      e.target.value = '';
    }
  };

  const handleAddImageUrl = () => {
    const trimmed = newImageUrlInput.trim();
    if (!trimmed) return;
    if (!formImages.includes(trimmed)) {
      setFormImages(prev => [...prev, trimmed]);
    }
    setNewImageUrlInput('');
  };

  const handleRemoveImage = (urlToRemove: string) => {
    setFormImages(prev => prev.filter(u => u !== urlToRemove));
    setFormColorVariants(prev =>
      prev.map(c => (c.image === urlToRemove ? { ...c, image: '' } : c))
    );
  };

  const handleAddColorRow = () => {
    setFormColorVariants(prev => [
      ...prev,
      { name: '', hex: '#111111', image: '' }
    ]);
  };

  const handleUpdateColorRow = (idx: number, field: keyof ProductColor, value: string) => {
    setFormColorVariants(prev =>
      prev.map((c, i) => {
        if (i !== idx) return c;
        if (field === 'name') {
          return { ...c, name: value, hex: resolveColorHex(value) };
        }
        return { ...c, [field]: value };
      })
    );
  };

  const handleRemoveColorRow = (idx: number) => {
    setFormColorVariants(prev => prev.filter((_, i) => i !== idx));
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();

    const parsedSizes = formSizes.split(',').map(s => s.trim()).filter(Boolean);
    const cleanedColors: ProductColor[] = formColorVariants
      .filter(c => c.name.trim())
      .map(c => ({
        name: c.name.trim(),
        hex: c.hex || resolveColorHex(c.name),
        ...(c.image ? { image: c.image } : {})
      }));

    // Merge all uploaded photos + any colour-specific photos into unique images list
    const allImages = Array.from(
      new Set([
        ...formImages,
        ...cleanedColors.map(c => c.image).filter((img): img is string => Boolean(img))
      ])
    );

    if (allImages.length === 0) {
      alert('Please add or upload at least one watch photo.');
      return;
    }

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
      dialColor: cleanedColors.map(c => c.name).join(' / ') || formDialColor,
      strapMaterial: formStrapMaterial,
      caseMaterial: formCaseMaterial,
      priceAED,
      originalPriceAED,
      discountedPrice,
      originalPrice,
      discountPercentage,
      stock: 25,
      sizes: parsedSizes.length > 0 ? parsedSizes : ['Ladies Size'],
      colors: cleanedColors.length > 0 ? cleanedColors : [{ name: 'Silver', hex: '#D9DCE0', image: allImages[0] }],
      images: allImages,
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
        'Dial': cleanedColors.map(c => c.name).join(', ') || formDialColor,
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
                    <th className="p-3.5">Watch & Photos</th>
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
                          <div className="flex items-center -space-x-2 shrink-0">
                            {(prod.images || []).slice(0, 3).map((imgUrl, idx) => (
                              <img
                                key={idx}
                                src={imgUrl}
                                alt={`${prod.name} ${idx + 1}`}
                                className="w-10 h-10 object-cover border border-neutral-300 bg-[#F8F8F8] rounded-xs shadow-xs"
                              />
                            ))}
                            {(prod.images?.length || 0) > 3 && (
                              <span className="w-7 h-7 rounded-full bg-[#111111] text-white text-[9px] font-mono flex items-center justify-center border border-white">
                                +{prod.images.length - 3}
                              </span>
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-[#111111] line-clamp-1">{prod.name}</p>
                            <div className="flex items-center space-x-2 mt-0.5">
                              <span className="text-[10px] text-[#777777] uppercase tracking-wider">
                                {prod.brand}
                              </span>
                              <span className="text-[9px] text-[#777777] font-mono">
                                ({prod.images?.length || 0} photos)
                              </span>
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
                        <div className="flex flex-wrap gap-1.5">
                          {(prod.colors || []).map((c, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center space-x-1 px-1.5 py-0.5 border border-neutral-200 bg-white text-[#111111] text-[10px]"
                            >
                              <span
                                className="w-2 h-2 rounded-full border border-neutral-300"
                                style={{ backgroundColor: c.hex }}
                              />
                              <span>{c.name}</span>
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="p-3.5 text-right font-bold text-[#111111]">
                        AED {(prod.priceAED || Math.round(prod.discountedPrice / 22.5)).toLocaleString('en-US')}
                      </td>
                      <td className="p-3.5 text-right text-[#777777] line-through text-[11px]">
                        AED {(prod.originalPriceAED || Math.round(prod.originalPrice / 22.5)).toLocaleString('en-US')}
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

            <form onSubmit={handleSaveProduct} className="p-6 space-y-5 text-xs max-h-[78vh] overflow-y-auto">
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
                    <option value="Women's Watches">Women's Watches (Ladies)</option>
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

              {/* MULTIPLE PHOTOS SECTION WITH LIVE PREVIEWS */}
              <div className="border border-neutral-200 p-4 bg-[#FAFAFA] space-y-3">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#111111] uppercase tracking-wider text-[11px] flex items-center space-x-1.5">
                    <ImageIcon className="w-4 h-4" />
                    <span>Watch Photos ({formImages.length})</span>
                  </label>

                  <label className="cursor-pointer inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#111111] text-white text-[11px] font-semibold hover:bg-neutral-800 transition">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isUploadingCloudinary ? 'Uploading...' : 'Upload Multiple Photos'}</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      disabled={isUploadingCloudinary}
                      onChange={handleMultipleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Live Preview Grid of Added Photos */}
                {formImages.length > 0 ? (
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {formImages.map((imgUrl, idx) => (
                      <div key={idx} className="relative aspect-square border border-neutral-300 bg-white group overflow-hidden">
                        <img
                          src={imgUrl}
                          alt={`Watch preview ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        {idx === 0 && (
                          <span className="absolute top-1 left-1 bg-[#111111] text-white text-[8px] font-bold uppercase px-1.5 py-0.5">
                            Main
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(imgUrl)}
                          className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-90 hover:opacity-100 transition"
                          title="Remove photo"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 border border-dashed border-neutral-300 bg-white text-center text-neutral-500 text-[11px]">
                    No photos added yet. Upload one or more photos above, paste an image URL, or pick from the vault below.
                  </div>
                )}

                {uploadFeedback && (
                  <p className="text-[10px] text-emerald-700 font-semibold flex items-center space-x-1">
                    <Check className="w-3 h-3 shrink-0" />
                    <span className="truncate">{uploadFeedback}</span>
                  </p>
                )}

                {/* Add by URL */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newImageUrlInput}
                    onChange={e => setNewImageUrlInput(e.target.value)}
                    placeholder="Or paste image URL and click Add..."
                    className="flex-1 px-3 py-1.5 border border-neutral-300 bg-white focus:outline-none focus:border-black font-mono text-[11px]"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    className="px-3 py-1.5 border border-[#111111] bg-white text-[#111111] hover:bg-[#111111] hover:text-white font-semibold transition text-[11px]"
                  >
                    + Add URL
                  </button>
                </div>

                {/* Quick Select Vault Photos */}
                <div>
                  <span className="text-[10px] uppercase font-bold text-neutral-500 block mb-1.5">
                    Quick Add Vault Photos (click to add/remove):
                  </span>
                  <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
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
                      { name: 'HUBLOT Blue', url: '/watches/hublot-33mm-blue.jpg' },
                      { name: 'HUBLOT Green', url: '/watches/hublot-33mm-green.jpg' },
                      { name: 'HUBLOT Black', url: '/watches/hublot-33mm-black.jpg' },
                      { name: 'HUBLOT Green Croc', url: '/watches/hublot-33mm-green-croc.jpg' },
                      { name: 'VERSACE Gold', url: '/watches/versace-33mm-gold.jpg' },
                      { name: 'VERSACE Silver+Gold', url: '/watches/versace-33mm-silver-gold.jpg' },
                      { name: 'VERSACE Silver', url: '/watches/versace-33mm-silver.jpg' },
                      { name: 'CARTIER Gold', url: '/watches/cartier-19mm-gold.jpg' },
                      { name: 'CARTIER Silver+Gold', url: '/watches/cartier-19mm-silver-gold.jpg' },
                      { name: 'CARTIER Silver', url: '/watches/cartier-19mm-silver.jpg' },
                      { name: 'CARTIER Diamond Gold', url: '/watches/cartier-19mm-diamond-gold.jpg' },
                      { name: 'CARTIER Diamond S+G', url: '/watches/cartier-19mm-diamond-silver-gold.jpg' },
                      { name: 'CARTIER Diamond Silver', url: '/watches/cartier-19mm-diamond-silver.jpg' },
                    ].map((preset, pIdx) => {
                      const isAdded = formImages.includes(preset.url);
                      return (
                        <button
                          key={pIdx}
                          type="button"
                          onClick={() => {
                            if (isAdded) handleRemoveImage(preset.url);
                            else setFormImages(prev => [...prev, preset.url]);
                          }}
                          className={`group relative aspect-square border overflow-hidden transition ${
                            isAdded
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
                          {isAdded && (
                            <span className="absolute top-0.5 right-0.5 bg-black text-white rounded-full p-0.5">
                              <Check className="w-2.5 h-2.5" />
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* MULTIPLE COLOURS BUILDER */}
              <div className="border border-neutral-200 p-4 bg-[#FAFAFA] space-y-3">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-[#111111] uppercase tracking-wider text-[11px]">
                    Colour Variants ({formColorVariants.length})
                  </label>
                  <button
                    type="button"
                    onClick={handleAddColorRow}
                    className="px-3 py-1 bg-[#111111] text-white text-[11px] font-semibold hover:bg-neutral-800 transition flex items-center space-x-1"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add Colour</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {formColorVariants.map((col, idx) => (
                    <div key={idx} className="flex flex-wrap sm:flex-nowrap items-center gap-2 bg-white p-2.5 border border-neutral-200">
                      <input
                        type="color"
                        value={col.hex || '#111111'}
                        onChange={e => handleUpdateColorRow(idx, 'hex', e.target.value)}
                        className="w-7 h-7 p-0 border border-neutral-300 cursor-pointer shrink-0"
                        title="Pick Swatch Colour"
                      />

                      <input
                        type="text"
                        placeholder="Colour Name (e.g. White, Gold)"
                        value={col.name}
                        onChange={e => handleUpdateColorRow(idx, 'name', e.target.value)}
                        className="flex-1 min-w-[110px] px-2.5 py-1.5 border border-neutral-300 focus:outline-none focus:border-black text-xs"
                      />

                      <select
                        value={col.image || ''}
                        onChange={e => handleUpdateColorRow(idx, 'image', e.target.value)}
                        className="px-2 py-1.5 border border-neutral-300 bg-white text-[11px] max-w-[140px]"
                      >
                        <option value="">Default Photo</option>
                        {formImages.map((imgUrl, i) => (
                          <option key={i} value={imgUrl}>
                            Photo {i + 1}
                          </option>
                        ))}
                      </select>

                      <label className="cursor-pointer px-2.5 py-1.5 border border-neutral-300 bg-[#F8F9FA] hover:border-black text-[10px] font-semibold shrink-0 flex items-center space-x-1">
                        <Upload className="w-3 h-3" />
                        <span>Upload</span>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={isUploadingCloudinary}
                          onChange={e => handleColorVariantImageUpload(idx, e)}
                          className="hidden"
                        />
                      </label>

                      {col.image && (
                        <img
                          src={col.image}
                          alt={col.name}
                          className="w-8 h-8 object-cover border border-neutral-300 shrink-0"
                        />
                      )}

                      {formColorVariants.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveColorRow(idx)}
                          className="p-1.5 text-red-600 hover:bg-red-50 transition shrink-0"
                          title="Remove Colour"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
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
                  <label className="block font-medium text-[#111111] mb-1">Strap Material</label>
                  <input
                    type="text"
                    value={formStrapMaterial}
                    onChange={e => setFormStrapMaterial(e.target.value)}
                    placeholder="Stainless Steel"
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
