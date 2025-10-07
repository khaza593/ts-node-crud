import { Request, Response } from 'express';
import { EmployeeModel } from "../db/EmployeeModel";


class EmployeeController {

    getEmployees = async (req: Request, res: Response) => {
        const employees = await EmployeeModel.find();
        return res.status(200).json({data: employees});
    }

    getEmployee = async (req: Request, res: Response) => {
        const { id } = req.params;
        const employee = await EmployeeModel.findById({_id: id});
        req.logger.info("User fetched successfully");
        return res.status(200).json({data: employee});
    }

    addEmployee = async (req: Request, res: Response) => {
        const { name , email, phone } = req.body;
        const newEmployee = new EmployeeModel({
            name,
            email,
            phone
        });

        await newEmployee.save();
        return res.status(201).json({"message": "Employee created successfully", data: newEmployee});
    }

    updateEmployee = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { name, email, phone } = req.body;
        const employee = await EmployeeModel.findByIdAndUpdate(id, req.body, { new : true});
        if (employee) {
            return res.status(200).json({ messgae: "Employee updated successfully", employee});
        } else {
            return res.status(401).json({
                message: "Employee not found"
            })
        }
    }

    deleteEmployee = async (req: Request, res: Response) => {
        const { id } = req.params;
        await EmployeeModel.findByIdAndDelete(id);
        return res.status(200).json({
            message: "Employee deleted successfully!"
        });
    }
}

export default new EmployeeController();