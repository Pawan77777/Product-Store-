import { create } from "zustand";

export const useProductStore = create((set) =>({
    products: [],
    setProducts: (products) => set({products}),
    createProduct: async (newProduct) => {
        if(!newProduct.name || !newProduct.image || !newProduct.price)
            return {success:false,message:"All fields are required"};

        try {
            const response =await fetch('/api/products',{
                method: 'POST',
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify(newProduct)
            })
            console.log("Response is :", response);
            const data=await response.json();
            if(response.ok){
                set((state)=>{
                    return {products:[...state.products,data.data]}
                })
            }
            return data;
        }
        catch(error){
            console.log("Error in creating product :"+error.message);
            return {success:false,message:"Server Error"};
        }
    },
    fetchProducts: async () => {
        try {
            const response =await fetch('/api/products');
            const data=await response.json();
            if(response.ok){
                set({products:data.data});
            }
            return data;
        }
        catch(error){
            console.log("Error in fetching products :"+error.message);
            return {success:false,message:"Server Error"};
        }
    },
    deleteProduct: async (productId) => {
        try {
            const response=await fetch(`/api/products/${productId}`,{
                method: 'DELETE'
            })
            const data=await response.json();
            if(!response.ok){
                return {success:false,message:data.message || "Failed to delete product"};
            }
                set((state)=>{
                    const updatedProducts=state.products.filter(product=>product._id!==productId);
                    return {products:updatedProducts};
                })
            return {success:true,message:"Product deleted successfully"};
        }
        catch(error){
            console.log("Error in deleting product :"+error.message);
            return {success:false,message:"Server Error"};
        }
    },
    updateProduct: async (productId,updatedInfo) => {
        try {
            const response=await fetch(`/api/products/${productId}`,{
                method: 'PUT',
                headers: {
                    'content-type': 'application/json'
                },
                body: JSON.stringify(updatedInfo)
            })
            const data=await response.json();
            if(!response.ok){
                return {success:false,message:data.message || "Failed to update product"};
            }
                set((state)=>{
                    const updatedProducts=state.products.map(product=>{
                        if(product._id==productId){
                            return {...product,...updatedInfo};
                        }
                        return product;
                    })
                    return {products:updatedProducts};
                })
                return {success:true,message:"Product updated successfully"};
            }
            catch(error){
                console.log("Error in updating product :"+error.message);
                return {success:false,message:"Server Error"};
            }
        }
    }
));

