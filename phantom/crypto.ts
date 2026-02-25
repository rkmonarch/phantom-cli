import nacl from "tweetnacl";
import bs58 from "bs58";

export function generateDappKeypair() {
    return nacl.box.keyPair();
}

export function deriveSharedSecret(
    phantomPubKey: string,
    dappSecretKey: Uint8Array
) {
    return nacl.box.before(
        bs58.decode(phantomPubKey),
        dappSecretKey
    );
}

export function encryptPayload(
    payload: any,
    sharedSecret: Uint8Array
) {
    const nonce = nacl.randomBytes(24);
    const message = Buffer.from(JSON.stringify(payload));

    const encrypted = nacl.box.after(message, nonce, sharedSecret);

    return {
        nonce: bs58.encode(nonce),
        data: bs58.encode(encrypted),
    };
}

export function decryptPayload(
    data: string,
    nonce: string,
    sharedSecret: Uint8Array
) {
    const decrypted = nacl.box.open.after(
        bs58.decode(data),
        bs58.decode(nonce),
        sharedSecret
    );

    if (!decrypted) throw new Error("Failed to decrypt");

    return JSON.parse(Buffer.from(decrypted).toString());
}
