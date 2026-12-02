export async function up(knex) {
    await knex.raw(`
        CREATE UNIQUE INDEX active_certificates
        ON certificates (user_progress_id)
        WHERE is_revoked = false;
    `);
}

export async function down(knex) {
    await knex.raw(`
        DROP INDEX IF EXISTS active_certificates
    `);
}