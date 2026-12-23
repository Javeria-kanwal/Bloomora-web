import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { calculateDeliveryFee, findDeliverySelection } from '../config/deliveryZones';
import { STORE_CONFIG } from '../config/storeConfig';

const StoreContext = createContext(null);

const CART_STORAGE_KEY = 'bloomora_cart_v1';
const WISHLIST_STORAGE_KEY = 'bloomora_wishlist_v1';
const DELIVERY_ZONE_STORAGE_KEY = 'bloomora_delivery_zone_v1';

const readStorage = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const parsed = readStorage(CART_STORAGE_KEY, []);
    return Array.isArray(parsed) ? parsed : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const parsed = readStorage(WISHLIST_STORAGE_KEY, []);
    return Array.isArray(parsed) ? parsed : [];
  });
  const [deliveryZone, setDeliveryZone] = useState(() => {
    const parsed = readStorage(DELIVERY_ZONE_STORAGE_KEY, null);
    return parsed && typeof parsed === 'object'
      ? parsed
      : { provinceId: '', cityId: '', areaId: '' };
  });

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(DELIVERY_ZONE_STORAGE_KEY, JSON.stringify(deliveryZone));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [deliveryZone]);

  const showToast = (message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3400);
  };

  const dismissToast = (id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  };

  const addToCart = (product, quantity = 1, selectedOption = null, openDrawer = true) => {
    const option = selectedOption || product.options?.[0] || { label: 'Standard', priceDelta: 0 };
    const unitPrice = product.price + (option.priceDelta || 0);
    const key = `${product.id}__${option.label}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === key);
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: product.id,
          slug: product.slug,
          name: product.name,
          categoryLabel: product.categoryLabel,
          image: product.images[0],
          optionLabel: option.label,
          unitPrice,
          quantity,
        },
      ];
    });

    showToast(`Added "${product.name}" to your bag.`);
    if (openDrawer) {
      setIsCartDrawerOpen(true);
    }
  };

  const removeFromCart = (key) => {
    setCart((prev) => {
      const target = prev.find((i) => i.key === key);
      if (target) {
        showToast(`Removed "${target.name}" from your bag.`, 'info');
      }
      return prev.filter((item) => item.key !== key);
    });
  };

  const updateCartQuantity = (key, nextQuantity) => {
    if (nextQuantity <= 0) {
      removeFromCart(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(99, nextQuantity) } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const isInWishlist = (productId) => wishlist.some((item) => item.id === productId);

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from your wishlist.`, 'info');
        return prev.filter((item) => item.id !== product.id);
      }
      showToast(`Saved "${product.name}" to your wishlist.`);
      return [
        ...prev,
        {
          id: product.id,
          slug: product.slug,
          name: product.name,
          subtitle: product.subtitle,
          categoryLabel: product.categoryLabel,
          price: product.price,
          originalPrice: product.originalPrice,
          isSale: product.isSale,
          image: product.images[0],
          options: product.options,
        },
      ];
    });
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cart]
  );

  const selectedDelivery = useMemo(
    () =>
      findDeliverySelection(
        deliveryZone?.provinceId,
        deliveryZone?.cityId,
        deliveryZone?.areaId
      ),
    [deliveryZone]
  );

  const deliveryCalculation = useMemo(
    () =>
      calculateDeliveryFee(
        selectedDelivery.area,
        cartSubtotal,
        STORE_CONFIG.freeDeliveryThresholdPKR
      ),
    [selectedDelivery.area, cartSubtotal]
  );

  const deliveryFee = deliveryCalculation.supported ? deliveryCalculation.fee : null;
  const cartTotal = cartSubtotal + (deliveryFee ?? 0);
  const wishlistCount = wishlist.length;

  const value = {
    cart,
    wishlist,
    deliveryZone,
    setDeliveryZone,
    selectedDelivery,
    deliveryCalculation,
    cartCount,
    cartSubtotal,
    deliveryFee,
    cartTotal,
    wishlistCount,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    isSearchOpen,
    setIsSearchOpen,
    toasts,
    showToast,
    dismissToast,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isInWishlist,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside a StoreProvider');
  }
  return ctx;
}
