const CREDENTIAL_ID_KEY = "safeping_biometric_credential";
const SAVED_PIN_KEY = "safeping_saved_pin";

function toBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";

  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte);
  });

  return btoa(binary)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

function fromBase64Url(value) {
  const base64 = value
    .replaceAll("-", "+")
    .replaceAll("_", "/")
    .padEnd(Math.ceil(value.length / 4) * 4, "=");

  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }

  return bytes;
}

function randomBytes(length = 32) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}

export function isBiometricSupported() {
  return Boolean(
    window.isSecureContext &&
    window.PublicKeyCredential &&
    navigator.credentials
  );
}

export async function hasPlatformAuthenticator() {
  if (!isBiometricSupported()) {
    return false;
  }

  try {
    if (
      typeof PublicKeyCredential
        .isUserVerifyingPlatformAuthenticatorAvailable !== "function"
    ) {
      return true;
    }

    return await PublicKeyCredential
      .isUserVerifyingPlatformAuthenticatorAvailable();
  } catch (error) {
    console.warn("Biometric capability check failed:", error);

    // Một số trình duyệt Android báo lỗi ở bước capability check
    // dù navigator.credentials.create vẫn hoạt động.
    return true;
  }
}

export function isBiometricRegistered() {
  return Boolean(localStorage.getItem(CREDENTIAL_ID_KEY));
}

export async function registerBiometric(pin) {
  if (!pin) {
    throw new Error("Bạn cần nhập PIN trước khi đăng ký sinh trắc học.");
  }

  if (!(await hasPlatformAuthenticator())) {
    throw new Error(
      "Thiết bị hoặc trình duyệt này chưa hỗ trợ xác thực sinh trắc học."
    );
  }

  const userId = randomBytes(16);

  const credential = await navigator.credentials.create({
    publicKey: {
      challenge: randomBytes(),
      rp: {
        name: "SafePing",
      },
      user: {
        id: userId,
        name: "safeping-owner",
        displayName: "Chủ sở hữu SafePing",
      },
      pubKeyCredParams: [
        {
          type: "public-key",
          alg: -7,
        },
        {
          type: "public-key",
          alg: -257,
        },
      ],
      authenticatorSelection: {
        authenticatorAttachment: "platform",
        residentKey: "preferred",
        userVerification: "required",
      },
      timeout: 60000,
      attestation: "none",
    },
  });

  if (!credential) {
    throw new Error("Không thể tạo thông tin xác thực.");
  }

  localStorage.setItem(
    CREDENTIAL_ID_KEY,
    toBase64Url(credential.rawId)
  );

  /*
   * Bản thử nghiệm lưu PIN trên thiết bị để dùng sau khi thiết bị
   * xác nhận người dùng. Không dùng PIN ngân hàng hoặc mật khẩu quan trọng.
   */
  localStorage.setItem(SAVED_PIN_KEY, pin);

  return true;
}

export async function authenticateBiometric() {
  const credentialId = localStorage.getItem(CREDENTIAL_ID_KEY);
  const savedPin = localStorage.getItem(SAVED_PIN_KEY);

  if (!credentialId || !savedPin) {
    throw new Error("Thiết bị này chưa đăng ký sinh trắc học.");
  }

  const assertion = await navigator.credentials.get({
    publicKey: {
      challenge: randomBytes(),
      allowCredentials: [
        {
          id: fromBase64Url(credentialId),
          type: "public-key",
          transports: ["internal"],
        },
      ],
      userVerification: "required",
      timeout: 60000,
    },
  });

  if (!assertion) {
    throw new Error("Xác thực sinh trắc học không thành công.");
  }

  return savedPin;
}

export function removeBiometric() {
  localStorage.removeItem(CREDENTIAL_ID_KEY);
  localStorage.removeItem(SAVED_PIN_KEY);
}