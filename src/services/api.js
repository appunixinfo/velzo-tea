import { FALLBACK_PRODUCTS } from "../data/fallbackProducts";

// Replace with your deployed Google Apps Script Web App URL
export const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbzfUMEq93mcBycjpT-Xbzyj7-t--u2QyCV4saY2qHng6BRWqm7h1g6FwyK6OwLXTyU0/exec";
export const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_U8p5uzueUCC5CL";

export async function fetchProductsFromAPI() {
  if (!APPS_SCRIPT_URL) return FALLBACK_PRODUCTS;

  try {
    const res = await fetch(APPS_SCRIPT_URL);
    const json = await res.json();
    if (json.status === "success" && Array.isArray(json.data) && json.data.length > 0) {
      return json.data;
    }
    return FALLBACK_PRODUCTS;
  } catch (err) {
    console.warn("Apps Script API unavailable, using fallback catalog:", err);
    return FALLBACK_PRODUCTS;
  }
}

export async function createRazorpayOrder(amount) {
  if (!APPS_SCRIPT_URL) return null; // Allows client-side test mode fallback
  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({ action: "create_razorpay_order", amount }),
  });
  return res.json();
}

export async function submitOrderToSheet(orderPayload) {
  if (!APPS_SCRIPT_URL) {
    return { status: "success", orderId: "VLZ-DEMO-" + Math.floor(1000 + Math.random() * 9000) };
  }
  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    body: JSON.stringify({ action: "place_order", ...orderPayload }),
  });
  return res.json();
}

export async function submitWholesaleEnquiry(enquiryPayload) {
  if (!APPS_SCRIPT_URL) {
    return { status: "success", enquiryId: "WLZ-DEMO-" + Math.floor(1000 + Math.random() * 9000) };
  }

  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "wholesale_enquiry", ...enquiryPayload }),
  });

  return res.json();
}

