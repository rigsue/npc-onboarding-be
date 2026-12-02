import {
    makeDepartment,
    findAllDepartments,
    findDepartmentById,
    updateDepartmentById,
    activateDepartmentById,
    deactivateDepartmentById,
    findActiveDepartment
} from "../models/deptModel.js";

import { findUserByDeptId } from "../models/userModel.js";

export async function createDepartment(req, res, next) {
    try {
        const {
            departmentName,
            description,
            isActive
        } = req.body;

        if (!departmentName) {
            return res.status(400).json({
                success: false,
                message: "Department name is required"
            });
        }

        const department = await makeDepartment({
            departmentName,
            description,
            isActive: isActive ?? true,
            createdBy: req.user.userId,
            updatedBy: req.user.userId
        });
        return res.status(201).json({
            message:"Successfully created a department",
            data: department
        });

    } catch (error) {
        next(error);
    }
}

export async function getAllDepartments(_req, res, next) {
    try{
        const departments = await findAllDepartments();

        return res.status(200).json({
            success: true,
            data: departments
        });
    } catch (error) {
        next(error);
    }
}

export async function getDepartmentById(req, res, next) {
    try{
        const { departmentId } = req.params;

        const { roleName, departmentId: userDepartmentId } = req.user;

        if (roleName === "Admin" && 
            Number(departmentId) !== Number(userDepartmentId)
        ) {
            return res.status(403).json({
                message: "Can only access ones department"
            });
        }

        const department = await findDepartmentById(departmentId);

        if(!department) {
            return res.status(404).json({
                success: false,
                message: "department not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: department
        });
    } catch (error) {
        next(error);
    }
}

// Get all department users
export async function getDeptUsers(req, res, next) {
    try {
        const { departmentId } = req.params;

        const id = Number(departmentId);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid deptartment ID"
            });
        }

        const department = await findDepartmentById(departmentId);

        if (!department) {
            return res.status(404).json({
                success: false,
                message: "Department not found"
            });
        }

        const users = await findUserByDeptId(departmentId);

        return res.status(200).json({
            success: true,
            data: users
        });
    } catch (error) {
        next (error);
    }
}

export async function updateDepartment(req, res, next) {
    try {
        const { departmentId } = req.params;

        const {
            departmentName,
            description,
        } = req.body;

        if (!departmentName) {
            return res.status(400).json({
                success: false,
                message: "Department name required"
            });
        }

        const department = await updateDepartmentById(
            departmentId,
            {
                departmentName,
                description,
                updatedBy: req.user.userId
            }
        );

        if(!department) {
            return res.status(404).json({
                success: false,
                message: "Department not found"
            });
        }
        return res.status(200).json({
            success: true,
            message: "Department updated successfully",
            data: department
        });
    } catch (error) {
        next(error);
    }
}

export async function deactivateDepartment(req, res, next) {
    try {
        const { departmentId } = req.params;

        const activateDept = await deactivateDepartmentById(
            departmentId,
            req.user.userId
        );

        if(!activateDept) {
            return res.status(404).json({
                message: "deactivate Department not found",
                data: activateDept
            });
        }
        return res.status(200).json({
            message: "Department deactivated successfully",
        });
    } catch (error) {
        next(error);
    }
}

export async function activateDepartment(req, res, next) {
    try {
        const { departmentId } = req.params;

        const activateDept = await activateDepartmentById(
            departmentId,
            req.user.userId
        );

        if(!activateDept) {
            return res.status(404).json({
                message: "activate Department not found",
                data: activateDept
            });
        }
        return res.status(200).json({
            message: "Department activated successfully",
        });
    } catch (error) {
        next(error);
    }
}

export async function getActiveDepartment(_req, res, next) {
    try {
        const departments = await findActiveDepartment();
        
        return res.status(200).json({
            success: true,
            message: "Active depts retrieved successfully",
            data: departments
        });
    } catch (error) {
        console.error("Get active dept error:", error);
        next(error);
    }
}