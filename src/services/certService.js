import { issuedCertCmplProgress } from "../models/certsModel";

export async function departmentIssuedCert(
    userProgressId, connection
) {
    if (!userProgressId) {
        throw new Error("Required user progress id");
    }
    const certificate = await issuedCertCmplProgress(
        userProgressId, connection
    );
    if(!certificate) {
        throw new Error("Department progress incomplete. Cannot issue cert");
    }
    return certificate;
}
