import { useEffect, useState } from "react";
import {
  PiPackageLight,
  PiCheckCircleLight,
  PiTruckLight,
  PiXCircleLight,
} from "react-icons/pi";
import { ShopRepo } from "../Api/ShopRepo"; // adjust path to your file

// Strapi base URL — needed because media urls come back relative
// (e.g. "/uploads/xxx.jpeg"). In a real project put this in an env var.
const STRAPI_BASE_URL = "http://localhost:1338";

// ---- Order status config ----
// keys must match the OrderStatus enumeration values in Strapi exactly
export const STATUS_MAP = {
  pending: {
    label: "Pending",
    icon: PiPackageLight,
    dot: "bg-gray-500",
    text: "text-gray-600 dark:text-gray-400",
  },
  confirmed: {
    label: "Confirmed",
    icon: PiCheckCircleLight,
    dot: "bg-amber-500",
    text: "text-amber-600 dark:text-amber-400",
  },
  preparing: {
    label: "Preparing",
    icon: PiPackageLight,
    dot: "bg-sky-500",
    text: "text-sky-600 dark:text-sky-400",
  },
  delivered: {
    label: "Delivered",
    icon: PiTruckLight,
    dot: "bg-emerald-500",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  cancelled: {
    label: "Cancelled",
    icon: PiXCircleLight,
    dot: "bg-red-500",
    text: "text-red-500 dark:text-red-400",
  },
};

export const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "confirmed", label: "Confirmed" },
  { key: "preparing", label: "Preparing" },
  { key: "delivered", label: "Delivered" },
  { key: "cancelled", label: "Cancelled" },
];

// ---- Helpers ----
// Order Item has no name/image of its own — they always come
// from the linked "product" relation.
export function getProductName(item) {
  return item.product?.name || "Product";
}

export function getProductImage(item) {
  // Strapi field is "img" (multiple media), not "image"
  const path = item.product?.img?.[0]?.url;
  if (!path) return null;
  return path.startsWith("http") ? path : `${STRAPI_BASE_URL}${path}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ---- The hook: everything the UI needs, nothing it doesn't ----
export function useOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await ShopRepo.My_Order();
        if (mounted) setOrders(res || []);
      } catch (err) {
        console.error("Failed to load orders:", err.message);
        if (mounted) {
          setError("Something went wrong while loading your orders");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  // Strapi field is "OrderStatus"
  const filteredOrders =
    filter === "all"
      ? orders
      : orders.filter((order) => order.OrderStatus === filter);

  function toggleExpanded(orderId) {
    setExpandedId((current) => (current === orderId ? null : orderId));
  }

  return {
    orders: filteredOrders,
    loading,
    error,
    filter,
    setFilter,
    expandedId,
    toggleExpanded,
  };
}