import express from "express"
import { adminAddProduct, adminDeleteOrder, adminDeleteProduct, adminOrderList, adminOrderUpdate, adminProductView, adminUpdateProduct, adminUpdateUser, adminViewUSers, categoriAdminView, CategoriDeleteAdmin, categorieAddAdmin, updateCategoriAdmin } from "../controller/admincontroll.js"
import { adminLogin} from "../controller/admincontroll.js"
import { isAdmin } from "../middlewares/auth.js"


const adminRouter = express.Router()

//====================category manage by admin===========================                   
adminRouter.post("/login",adminLogin)//
adminRouter.use(isAdmin);



adminRouter.get("/category",categoriAdminView)//
adminRouter.post("/category",categorieAddAdmin)//
adminRouter.put("/category/:id",updateCategoriAdmin)//
adminRouter.delete("/category/:id", CategoriDeleteAdmin)//


//====================product manage by admin=========================== 

adminRouter.get("/products",adminProductView)//
adminRouter.post("/products", adminAddProduct)//
adminRouter.put("/products/:id", adminUpdateProduct)//
adminRouter.delete("/products/:id", adminDeleteProduct)//




//========================= users manage by admin ==========================

adminRouter.get("/users", adminViewUSers)//
adminRouter.put("/users/:id", adminUpdateUser)

//orders manage by admin

adminRouter.get("/orders", adminOrderList)//
adminRouter.put("/orders/:id", adminOrderUpdate)//
adminRouter.delete("/orders/:id", adminDeleteOrder)

export default  adminRouter;