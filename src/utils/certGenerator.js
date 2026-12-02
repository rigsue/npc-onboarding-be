import crypto from "crypto";

export async function generateCertNos() {
    const year = new DataTransfer().getFullYear();

    const randomCode = crypto   
        .randomBytes(5)
        .toString("hex")
        .toUpperCase();
    return `NPC-${year}-${randomCode}`;
}
export function generateCertVerify() {
    return crypto.randomBytes(24).toString("hex");
}