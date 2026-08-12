import type { AdminOrderRow, FulfillmentStatus } from "@/utils/admin-orders.functions";

export const STATUS_LABEL: Record<FulfillmentStatus, string> = {
  new: "New",
  processing: "Processing",
  packed: "Packed",
  shipped: "Shipped",
  delivered: "Delivered",
  on_hold: "On hold",
  cancelled: "Cancelled",
};

export const STATUS_CLASS: Record<FulfillmentStatus, string> = {
  new: "border-ember/40 bg-ember/10 text-ember",
  processing: "border-champagne/50 bg-champagne/10 text-ink",
  packed: "border-champagne/50 bg-champagne/20 text-ink",
  shipped: "border-ink/30 bg-ink/5 text-ink",
  delivered: "border-ash/40 bg-ash/10 text-smoke",
  on_hold: "border-ember/40 bg-ivory text-ember",
  cancelled: "border-ash/40 bg-ash/10 text-ash line-through",
};

export const CARRIERS = ["UPS", "FedEx", "USPS", "DHL", "Local courier"];

export function trackingLink(order: {
  fulfillment: { carrier: string | null; trackingNumber: string | null; trackingUrl: string | null };
}): string | null {
  const { carrier, trackingNumber, trackingUrl } = order.fulfillment;
  if (trackingUrl) return trackingUrl;
  if (!trackingNumber) return null;
  const n = encodeURIComponent(trackingNumber);
  switch ((carrier ?? "").toLowerCase()) {
    case "ups":
      return `https://www.ups.com/track?tracknum=${n}`;
    case "fedex":
      return `https://www.fedex.com/fedextrack/?trknbr=${n}`;
    case "usps":
      return `https://tools.usps.com/go/TrackConfirmAction?tLabels=${n}`;
    case "dhl":
      return `https://www.dhl.com/en/express/tracking.html?AWB=${n}`;
    default:
      return null;
  }
}

export function money(cents: number | null | undefined, currency = "usd") {
  if (cents == null) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(cents / 100);
}

const CSV_COLUMNS = [
  "Order",
  "Date",
  "Customer",
  "Email",
  "Phone",
  "Items",
  "Total",
  "Payment",
  "Fulfillment",
  "Carrier",
  "Tracking",
  "City",
  "State",
  "Country",
  "Notes",
];

function cell(value: unknown): string {
  const text = value == null ? "" : String(value);
  // Guard against spreadsheet formula injection on export.
  const safe = /^[=+\-@]/.test(text) ? `'${text}` : text;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function ordersToCsv(orders: AdminOrderRow[]): string {
  const rows = orders.map((o) =>
    [
      o.id,
      new Date(o.created).toLocaleString(),
      o.name,
      o.email,
      o.phone,
      o.itemSummary,
      o.amountTotal == null ? "" : (o.amountTotal / 100).toFixed(2),
      o.refunded ? "refunded" : o.paymentStatus,
      STATUS_LABEL[o.fulfillment.status],
      o.fulfillment.carrier,
      o.fulfillment.trackingNumber,
      o.shippingCity,
      o.shippingState,
      o.shippingCountry,
      o.fulfillment.notes,
    ]
      .map(cell)
      .join(","),
  );
  return [CSV_COLUMNS.map(cell).join(","), ...rows].join("\n");
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
