import { PiReceiptLight, PiCaretDownBold } from "react-icons/pi";
import {
  useOrders,
  STATUS_MAP,
  FILTERS,
  getProductName,
  getProductImage,
  formatDate,
} from "../hooks/useOrders.js";

export default function MyOrders() {
  const {
    orders,
    loading,
    error,
    filter,
    setFilter,
    expandedId,
    toggleExpanded,
  } = useOrders();

  return (
    <section className="w-full min-h-screen bg-whitee dark:bg-dark-color px-4 py-10 md:px-8 lg:px-16 xl:px-24">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col gap-2 mb-8 border-b border-[#6a2934]/15 dark:border-white/10 pb-6">
          <div className="flex items-center gap-2 text-[#a35a63] dark:text-[#ffade0]">
            <PiReceiptLight size={26} />
            <span className="text-sm font-semibold tracking-widest uppercase">
              My Account
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl xl:text-5xl font-bold text-[#6a2934] dark:text-dark-font">
            My Orders
          </h1>
          <p className="text-sm md:text-base text-[#6a2934]/70 dark:text-dark-font/60">
            Track all your past and current orders in one place
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8 no-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold border transition-colors duration-150 cursor-pointer
                ${
                  filter === f.key
                    ? "bg-[#6a2934] border-[#6a2934] text-whitee dark:bg-[#ffade0] dark:border-[#ffade0] dark:text-dark-color"
                    : "border-[#6a2934]/25 text-[#6a2934] hover:bg-[#6a2934]/5 dark:border-white/20 dark:text-dark-font dark:hover:bg-white/5"
                }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <OrdersSkeleton />
        ) : error ? (
          <p className="text-center text-red-500 py-10">{error}</p>
        ) : orders.length === 0 ? (
          <EmptyState filter={filter} />
        ) : (
          <div className="flex flex-col gap-5">
            {orders.map((order) => (
              <OrderTicket
                key={order.id}
                order={order}
                expanded={expandedId === order.id}
                onToggle={() => toggleExpanded(order.id)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ---------------------------------------------
// Order card — "ticket"
// ---------------------------------------------
function OrderTicket({ order, expanded, onToggle }) {
  const status = STATUS_MAP[order.OrderStatus] || STATUS_MAP.pending;
  const StatusIcon = status.icon;

  const items = order.order_items || [];
  const previewItems = items.slice(0, 4);
  const remaining = items.length - previewItems.length;

  return (
    <div className="relative bg-white dark:bg-lark-color rounded-2xl border border-[#6a2934]/10 dark:border-white/10 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden">
      <div className={`h-1.5 w-full ${status.dot}`} />

      <div className="p-4 md:p-6">
        {/* card header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
          <div>
            <p className="text-xs text-[#6a2934]/50 dark:text-dark-font/50 mb-1">
              Order Number
            </p>
            <p className="font-bold text-[#6a2934] dark:text-dark-font text-lg">
              #{order.orderRef || order.id}
            </p>
          </div>

          <div className="text-left">
            <p className="text-xs text-[#6a2934]/50 dark:text-dark-font/50 mb-1">
              Order Date
            </p>
            <p className="text-sm font-medium text-[#6a2934] dark:text-dark-font">
              {formatDate(order.createdAt)}
            </p>
          </div>

          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#6a2934]/5 dark:bg-white/5 text-sm font-semibold ${status.text}`}
          >
            <StatusIcon size={18} />
            {status.label}
          </div>
        </div>

        {/* products preview */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex -space-x-3">
            {previewItems.map((item, i) => {
              const image = getProductImage(item);
              const name = getProductName(item);
              return image ? (
                <img
                  key={i}
                  src={image}
                  alt={name}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl object-cover border-2 border-white dark:border-lark-color"
                />
              ) : (
                <div
                  key={i}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#6a2934]/10 dark:bg-white/10 border-2 border-white dark:border-lark-color"
                />
              );
            })}
            {remaining > 0 && (
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-[#6a2934]/10 dark:bg-white/10 border-2 border-white dark:border-lark-color flex items-center justify-center text-xs font-bold text-[#6a2934] dark:text-dark-font">
                +{remaining}
              </div>
            )}
          </div>
          <p className="text-sm text-[#6a2934]/60 dark:text-dark-font/60 ml-2">
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>

        {/* dashed divider */}
        <div className="relative flex items-center my-4">
          <div className="absolute -left-6 md:-left-8 w-4 h-4 rounded-full bg-whitee dark:bg-dark-color" />
          <div className="w-full border-t-2 border-dashed border-[#6a2934]/15 dark:border-white/15" />
          <div className="absolute -right-6 md:-right-8 w-4 h-4 rounded-full bg-whitee dark:bg-dark-color" />
        </div>

        {/* footer: total + details button */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-[#6a2934]/50 dark:text-dark-font/50">
              Total
            </p>
            <p className="font-bold text-xl text-[#6a2934] dark:text-[#ffade0]">
              {order.total} EGP
            </p>
          </div>

          <button
            onClick={onToggle}
            className="flex items-center gap-1.5 text-sm font-semibold text-[#6a2934] dark:text-dark-font cursor-pointer hover:opacity-70 transition-opacity"
          >
            Order Details
            <PiCaretDownBold
              className={`transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        {/* expanded details */}
        {expanded && (
          <div className="mt-5 pt-5 border-t border-[#6a2934]/10 dark:border-white/10 flex flex-col gap-3">
            {items.map((item, i) => (
              <div key={i} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {getProductImage(item) && (
                    <img
                      src={getProductImage(item)}
                      alt={getProductName(item)}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                  )}
                  <div>
                    <p className="text-sm font-medium text-[#6a2934] dark:text-dark-font">
                      {getProductName(item)}
                    </p>
                    <p className="text-xs text-[#6a2934]/50 dark:text-dark-font/50">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
                <p className="text-sm font-semibold text-[#6a2934] dark:text-dark-font">
                  {item.priceAtOrder} EGP
                </p>
              </div>
            ))}

            {order.address && (
              <div className="mt-2 pt-3 border-t border-[#6a2934]/10 dark:border-white/10">
                <p className="text-xs text-[#6a2934]/50 dark:text-dark-font/50 mb-1">
                  Delivery Address
                </p>
                <p className="text-sm text-[#6a2934] dark:text-dark-font">
                  {order.address}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ---------------------------------------------
// Empty state
// ---------------------------------------------
function EmptyState({ filter }) {
  const message =
    filter === "all"
      ? "You haven't placed any orders yet. Once you do, you'll find all the details here."
      : "No orders with this status right now.";

  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-4">
      <PiReceiptLight size={64} className="text-[#6a2934]/25 dark:text-white/15 mb-4" />
      <p className="text-[#6a2934]/60 dark:text-dark-font/60 max-w-xs">
        {message}
      </p>
    </div>
  );
}

// ---------------------------------------------
// Loading skeleton
// ---------------------------------------------
function OrdersSkeleton() {
  return (
    <div className="flex flex-col gap-5">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="h-48 rounded-2xl bg-[#6a2934]/5 dark:bg-white/5 animate-pulse"
        />
      ))}
    </div>
  );
}