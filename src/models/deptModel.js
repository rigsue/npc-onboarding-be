import pool from "../config/db.js";

// create department 
export async function makeDepartment(department, connection = pool) {
    const sql = `
    INSERT INTO departments (
        department_name,
        description,
        is_active,
        created_by,
        updated_by
    )
    VALUES ($1, $2, $3, $4, $5)
    RETURNING
        department_id,
        department_name,
        description,
        is_active,
        created_at,
        updated_at,
        created_by,
        updated_by;
    `;
    const values = [
        department.departmentName,
        department.description,
        department.isActive,
        department.createdBy,
        department.updatedBy
    ];
    const { rows } = await connection.query(sql, values);

    return rows[0];
}

// find all dept
export async function findAllDepartments(connection = pool) {
    const sql = `
    SELECT
        department_id,
        department_name,
        description,
        is_active,
        created_at,
        updated_at,
        created_by,
        updated_by
    FROM departments
    ORDER BY department_id;
    `;
    const { rows } = await connection.query(sql);

    return rows;
}

// find dept by id
export async function findDepartmentById(
    departmentId, connection = pool
) {
    const sql = `
    SELECT
        department_id,
        department_name,
        description,
        is_active,
        created_at,
        updated_at,
        created_by,
        updated_by
    FROM departments
    WHERE department_id = $1;
    `;
    const values= [departmentId];

    const { rows } = await connection.query(sql, values);

    return rows [0];
};

// find active dept 
export async function findActiveDepartment(connection = pool) {
    const sql = `
    SELECT
        department_id,
        department_name,
        description,
        is_active
    FROM departments
    WHERE is_active = true
    ORDER BY department_id;
    `;
    const { rows } = await connection.query(sql);

    return rows;
}

// update dept by id
export async function updateDepartmentById(
    departmentId, department, connection = pool
) {
    const sql = `
    UPDATE departments
    SET
        department_name = $1,
        description = $2,
        updated_by = $3,
        updated_at = NOW()
    WHERE department_id = $4
    RETURNING
        department_id,
        department_name,
        description,
        is_active,
        created_at,
        updated_at,
        created_by,
        updated_by;
    `;
    const values = [
        department.departmentName,
        department.description,
        department.updatedBy,
        departmentId
    ];
    const  { rows } = await connection.query(sql, values);
    return rows [0];
};

// deactivate dept by id 
export async function deactivateDepartmentById(
    departmentId, updatedBy, connection = pool
) {
    const sql = `
    UPDATE departments
    SET    
        is_active = false,
        updated_by = $1,
        updated_at = NOW()
    WHERE department_id = $2
    RETURNING 
        department_id,
        department_name,
        description,
        is_active,
        updated_at,
        updated_by;
    `;

    const values = [updatedBy, departmentId];

    const { rows } = await connection.query(sql, values);

    return rows [0];
}

// activate dept by id 
export async function activateDepartmentById(
    departmentId, updatedBy, connection = pool
) {
    const sql = `
    UPDATE departments
    SET    
        is_active = true,
        updated_by = $1,
        updated_at = NOW()
    WHERE department_id = $2
    RETURNING *;
    `;

    const values = [updatedBy, departmentId];

    const { rows } = await connection.query(sql, values);

    return rows [0];
}