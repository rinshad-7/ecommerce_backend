import categories from "../model/categorymodel.js";
import products from "../model/productmodel.js";
import users from "../model/usermodel.js";
import orders from "../model/orderschema.js";
import bcrypt from "bcrypt"


export async function adminLogin(req, res) {
  try {
    const { Email, password } = req.body;
    const trimmedEmail = Email.trim().toLowerCase(); 

    const existingUser = await users.findOne({ Email: trimmedEmail });
    if (!existingUser) {
      return res.status(404).json("Email not found");
    }

    const pass = await bcrypt.compare(password, existingUser.password);
    if (!pass) {
      return res.status(401).json("Incorrect password");
    }

    if (existingUser.role !== "admin") {
      return res.status(403).json("Access denied: not an admin");
    }

    
    req.session.role = existingUser.role;
    req.session.userId = existingUser._id;


    req.session.save((err) => {
      if (err) {
        console.error("Session save error:", err);
        return res.status(500).json("Session error");
      }

      return res.status(200).json({
        message: "Admin login successful",
        success: true,
      });
    });

  } catch (err) {
    console.error("Admin login error:", err);
    return res.status(500).json("Server error");
  }
}


//============================category admin view ================================

export  async function categoriAdminView (req,res){
    try {
        const  showuser = await categories.find({});
        console.log(showuser)

        res.json(showuser)
    }catch (err){
        console.error(err)
    }
}



//====================================admin category add =============================

export async function categorieAddAdmin (req,res){

     try{

        
         const {name ,description} = req.body
     
         const existingcategorie = await categories.findOne({name:name});
         if(existingcategorie){
             return res.json("this category exists")
         }
         const result = await categories.create({
             name : name,
            description : description
         })
         console.log(result);
     
         res.json({
             message: "category is added",
             success : true,
             categoryId : result._Id
         })

     }catch (err) {
        console.log(err)

     }

    
}

export async function updateCategoriAdmin (req,res){
    try{

        const id = req.params.id;
    
        const found = await categories.findByIdAndUpdate(id, req.body,{ new: true} )

        if(found){
            res.status(200).json({
               messaage : `${found.name} is updated`,
               success : true
            })
        }else{
            res.json("no updation found")
        }
    }catch(err){
    console.error("Delete cart error",err)
    res.status(500).json({messaage : "server error", error: err.messaage})
    }


}


//========================================= categori delete admin ===============================

export async function CategoriDeleteAdmin (req,res){
    try{
        const id = req.params.id 
    
        const found = await categories.findByIdAndDelete(id)
        if(found) {
            res.status(200).json({
                messaage : `${found.name} is deleted`,
                success : true
            })
        } else {
            res.json("not deletd")
        }

    }catch(err){
        console.error("delete cart error",err);
        res.status(500).json({messaage: "server error", error: err.messaage})
    }

}



//========================================= admin product view ===============================

export async function adminProductView (req,res){
    try{
        const product = await products.find().populate("category")

        res.json(product)
    }catch (error){
        console.error(error)
        throw new Error("error found")
    }
}

//========================================= admin add product ===============================

export async function adminAddProduct(req, res) {
  try {
    const { name, description, price, image, category } = req.body;


    const normalizedName = name.trim().replace(/\s+/g, ' ').toLowerCase();
    console.log(normalizedName)
    
    const found = await products.findOne({
      normalizedName: normalizedName,
    });

    if (found) {
      return res.status(400).json("Product already exists");
    }

    const product = await products.create({
      name: name.trim(),
      normalizedName,    
      description,
      price,
      category,
    });

    console.log(product);
    res.status(200).json("The product was added");
  } catch (err) {
    console.error(err);
    res.status(500).json("Error found");
  }
}

//========================================= admin update product ===============================

export async function adminUpdateProduct (req,res) {

    try{
        const id = req.params.id
   
        const update = await products.findByIdAndUpdate(id, req.body,{ new: true })

    if(update){
        res.status(200).json({
                 message: `${update.name} this product is updated`
        })
    }else{
        res.json("not updated")
    }
    }catch(err){
        console.error(err)
    }

}




//========================================= admin delete product ===============================


export async function adminDeleteProduct (req,res) {
    try{
        const id = req.params.id;
        const deleted = await products.findByIdAndDelete(id)

        if(!deleted) {
            res.status(404).json("not found the product")
        }
        res.status(200).json({
            message : `${deleted.name} is deleted`
        })
    }catch (err){
        console.error(err)
    }
}





//========================================= admin view users =============================== 

export async function adminViewUSers (req,res){
    try {
        const user = await users.find({})
        // console.log(user)

        if(!user){
            res.status(500).json("no user found")
        }
        res.status(200).json(user)
    }catch(err){
        console.error(err)
    }
}
     


//========================================= admin update user =============================== 

export async function  adminUpdateUser (req,res){
     
    try{
        const id = req.params.id;
        const {status} = req.body;
        const found = await users.findByIdAndUpdate(id, {status:status},{ new: true });
        if(!found){
            return res.status(404).json("user not found")
        }
             console.log(found);
             
        res.status(200).json({
            message : `${found.username} is updated`,
            success : true
        })

    }catch(err){
        console.error(err)
    }

}


//========================================= admin order list  =============================== 

export async function adminOrderList (req,res){
       try{
        const order =  await orders.find({})

        if(!order){
            res.status(404).json("no orders found")
        }
        res.status(200).json(order)
       }catch(err){
        console.error(err)
       }
}


//========================================= admin order update  =============================== 


export async function adminOrderUpdate (req,res) {
         
    try{
        const id = req.params.id
    
        console.log(id)
    
        const found = await orders.findByIdAndUpdate(id, req.body,{ new: true })
    
        if(!found){
            res.status(404).json("order not found")
        }
    
        res.status(200).json(`${found} is updated`)

    }catch(err){
        console.error(err)
    }

}


//========================================= admin delete orders =============================== 

 
export async function adminDeleteOrder (req,res) {
    try{
        const id = req.params.id;

        const found = await orders.findByIdAndDelete(id)

        if(!found){
            res.status(404).json("user not found")
        }

        res.status(200).json("order delet successfully")
    }catch (err) {
        console.error(err)
    }
}