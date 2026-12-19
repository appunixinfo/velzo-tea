import { FALLBACK_PRODUCTS } from "../data/fallbackProducts";

// Replace with your deployed Google Apps Script Web App URL
export const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || "https://script.google.com/macros/s/AKfycbzfUMEq93mcBycjpT-Xbzyj7-t--u2QyCV4saY2qHng6BRWqm7h1g6FwyK6OwLXTyU0/exec";
export const RAZORPAY_KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_live_UDPzNK3hVVjQRJ";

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

export async function createRazorpayOrder(amountInRupees, details = {}) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    redirect: "follow",
    body: JSON.stringify({
      action: "create_razorpay_order",
      amount: amountInRupees,
      customer: details.customer || {},
      description: details.description || "",
      itemsSummary: details.itemsSummary || "",
    }),
  });

  const text = await res.text();
  const data = JSON.parse(text);
  if (!res.ok || data.status === "error" || data.error) {
    throw new Error(data.error || `Order creation failed (${res.status})`);
  }
  return data;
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

export async function submitBusinessEnquiry(enquiry) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    redirect: "follow",
    body: JSON.stringify({
      action: "business_enquiry",
      partnerType: enquiry.partnerType,
      name: enquiry.name,
      businessName: enquiry.businessName,
      phone: enquiry.phone,
      cityState: enquiry.cityState,
      monthlyVolume: enquiry.monthlyVolume,
      products: enquiry.products,
      notes: enquiry.notes,
    }),
  });

  const text = await res.text();
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("Unexpected response from server. Please use WhatsApp below.");
  }

  if (!res.ok || data.status !== "success") {
    throw new Error(data.error || "Failed to save business enquiry.");
  }
  return data; // { status: "success", enquiryId: "BIZ-..." }
}

async function postToScript(payload) {
  const res = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    redirect: "follow",
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Server returned an unexpected response. Please try again.");
  }
}

// export async function lookupPremixCustomer(query) {
//   return postToScript({
//     action: "premix_lookup",
//     query,
//   });
// }

// export async function registerPremixCustomer(details) {
//   return postToScript({
//     action: "premix_register",
//     name: details.name,
//     businessName: details.businessName,
//     mobile: details.mobile,
//     address: details.address || "",
//   });
// }

export async function registerUser({
  name,
  mobile,
  password,
  businessName = "",
  address = "",
}) {
  const res = await postToScript({
    action: "customer_register",
    name,
    mobile,
    password,
    businessName,
    address,
  });

  if (res.customer && !res.user) {
    res.user = res.customer;
  }
  return res;
}

export async function loginUser({ mobile, password }) {
  const res = await postToScript({
    action: "customer_login",
    mobile,
    password,
  });

  if (res.customer && !res.user) {
    res.user = res.customer;
  }
  return res;
}

export async function fetchCustomerProfile(token) {
  return postToScript({
    action: "customer_profile",
    token,
  });
}

export async function fetchUserOrders(token) {
  const res = await postToScript({
    action: "customer_orders",
    token,
  });

  if (res.customer && !res.user) {
    res.user = res.customer;
  }
  if (!res.orders) {
    res.orders = Array.isArray(res.retailOrders) ? res.retailOrders : [];
  }
  return res;
}

export async function submitPremixOrder(order) {
  return postToScript({
    action: "premix_place_order",
    token: order.token,
    name: order.name,
    mobile: order.mobile,
    address: order.address,
    notes: order.notes || "",
    items: order.items,
  });
}




