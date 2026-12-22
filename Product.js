import React from 'react'

export default function Product() {
    let products =[{
        "name":"Hot wheels F1",
        "price":"RS.320",
        "description":"⭐⭐⭐⭐⭐(5.0)",
        "image":"https://img.drz.lazcdn.com/g/kf/S3ad60db49f9b4447a1ff932e6d16976fs.jpg_200x200q90.jpg"
    }, 
    {
        "name":"Air Force 1 Sneaker",
        "price":"RS.1,249",
        "description":"⭐⭐⭐½ (3.5)",
        "image":"https://img.drz.lazcdn.com/static/np/p/be175f06b11b028ff3dc4923831d9dee.jpg_200x200q90.jpg"
    },
    {
        "name":"Ultima sound box s20 ",
        "price":"RS. 4,989",
        "description":"⭐⭐⭐⭐½ (4.5)",
        "image":"https://img.drz.lazcdn.com/g/kf/S558a0dabb4744a709cba3fe1f767014eT.png_200x200q90.png"
    },
    {
        "name":"Airpods pro 2 Gen ",
        "price":"RS.1,299",
        "description":"⭐⭐⭐⭐ (4.0)",
        "image":"https://img.drz.lazcdn.com/g/kf/S4313af9a34cc44bba81383ad59090aa34.jpg_200x200q90.jpg"
    },
    {
        "name":"Flying Remote Control Helicopter",
        "price":"RS.700",
        "description":"⭐⭐ (2)",
        "image":"https://img.drz.lazcdn.com/static/np/p/f96266f78d06f38e6b9d3a39ba535e74.jpg_200x200q80.jpg_.avif"
    },
    {
        "name":"Acoustic Guitar matte finish",
        "price":"RS.5,399",
        "description":"⭐⭐⭐⭐⭐ (5.0)",
        "image":"https://img.drz.lazcdn.com/static/np/p/c5055bd69c1dfa7b1172c46f8fa97693.jpg_200x200q80.jpg_.avif"
    },
    {
        "name":"Playstation 4",
        "price":"RS.1,800",
        "description":"⭐⭐⭐⭐ (4.0)",
        "image":"https://img.drz.lazcdn.com/g/kf/Sc4b78176b823446cba7d8bb3b99a1c00I.jpg_200x200q80.jpg_.avif"
    },
    {
        "name":"Cute Panda night light",
        "price":"RS.725",
        "description":"⭐⭐⭐⭐ (4.0)",
        "image":"https://img.drz.lazcdn.com/static/np/p/946d0e9d8649ee084bd1c9869b3aafe1.jpg_200x200q80.jpg_.avif"
    }]

  return (
    <div 
       style={{display:"flex",justifyContent:"space-evenly",margin:"10px" ,flexWrap:"wrap"}}>

       {products.map((product)=>(
            <div 
              style={{h1:{margin:"5px 0",textAlign:"center"},height:"500px", width:"400px",border:"2px solid black",margin:"10px",padding:"10px"}}>
                <img src={product.image}  style={{height:"60%",width:"100%",objectFit:"contain"}} />
                <h1>{product.name}</h1>
                <h3>{product.price}</h3>
                <p>{product.description}</p>
                
     </div>

        ))}      
    </div>
  )
}
