const API_URL =
  import.meta.env.VITE_SAFEPING_API_URL ||
  "https://script.google.com/macros/s/AKfycbzLtmA1MtDco8qQSpw4B-LBli7h4fOM3F2y5olkpvH2lksQG81GCv1QAfsf8JlZqtm5/exec";

async function request(params) {
  const url = new URL(API_URL);
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      url.searchParams.set(key, String(value));
    }
  });

  const response = await fetch(url.toString(), {
    method: "GET",
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Không thể kết nối máy chủ (${response.status}).`);
  }

  const data = await response.json();

  if (data.success === false) {
    throw new Error(data.message || "Yêu cầu không thành công.");
  }

  return data;
}

export function getStatus() {
  return request({ action: "status", t: Date.now() });
}

export function checkIn(pin) {
  return request({
    action: "checkin",
    pin,
    device: navigator.userAgent.slice(0, 180),
    t: Date.now()
  });
}
