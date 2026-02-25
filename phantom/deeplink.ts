import bs58 from "bs58";

const BASE = "https://phantom.app/ul/v1";

export function buildConnectLink({
    dappEncryptionPublicKey,
    redirectLink,
    appUrl,
    cluster = "devnet",
}: {
    dappEncryptionPublicKey: Uint8Array;
    redirectLink: string;
    appUrl: string;
    cluster?: string;
}) {
    const params = new URLSearchParams({
        app_url: appUrl,
        dapp_encryption_public_key: bs58.encode(dappEncryptionPublicKey),
        redirect_link: redirectLink,
        cluster,
    });

    return `${BASE}/connect?${params.toString()}`;
}