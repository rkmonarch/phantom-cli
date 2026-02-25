#!/usr/bin/env bun
import { Command } from "commander";
import qrcode from "qrcode-terminal";
import bs58 from "bs58";

import {
    generateDappKeypair,
    deriveSharedSecret,
    decryptPayload,
} from "./phantom/crypto";
import { buildConnectLink } from "./phantom/deeplink";
import { waitForCallback } from "./phantom/callback";
import { saveSession } from "./phantom/session";

const program = new Command();

program
    .command("connect")
    .action(async () => {
        const port = 8899;
        const redirect = `http://127.0.0.1:${port}/callback`;

        const dappKeypair = generateDappKeypair();

        const link = buildConnectLink({
            dappEncryptionPublicKey: dappKeypair.publicKey,
            redirectLink: redirect,
            appUrl: "https://rkmonarch.com",
        });

        console.log("\nScan with Phantom Mobile:\n");
        qrcode.generate(link, { small: true });

        const params = await waitForCallback(port);

        const phantomPubKey = params.get("phantom_encryption_public_key")!;
        const nonce = params.get("nonce")!;
        const data = params.get("data")!;

        const sharedSecret = deriveSharedSecret(
            phantomPubKey,
            dappKeypair.secretKey
        );

        const decrypted = decryptPayload(data, nonce, sharedSecret);

        saveSession({
            userPublicKey: decrypted.public_key,
            session: decrypted.session,
            phantomEncryptionPublicKey: phantomPubKey,
            dappSecretKey: bs58.encode(dappKeypair.secretKey),
        });

        console.log("\nConnected as:", decrypted.public_key);
    });

program.parse();