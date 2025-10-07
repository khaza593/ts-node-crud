import express from 'express';
import EmployeeController from './controllers/EmployeeController';

const router = express.Router();

router.get("/", EmployeeController.getEmployees);
router.get("/:id", EmployeeController.getEmployee);
router.post("/", EmployeeController.addEmployee);
router.put("/:id", EmployeeController.updateEmployee);
router.delete("/", EmployeeController.deleteEmployee);

export default router;