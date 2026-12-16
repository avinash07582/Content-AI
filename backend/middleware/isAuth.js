
import jwt from "jsonwebtoken"
export const isAuth = (req,res,next)=>{
    try {
        const token = req.cookies?.token

        if(!token){
            return res.status(401).json({
                success:false,
                message:"Token not found"
            })

             }
             const decoded = jwt.verify(token,process.env.JWT_SECRET)

             if(!decoded){
                 return res.status(400).json({
                success:false,
                message:"Invalid Token"
            })

}
            req.userId = decoded.userId

            next ()
    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
                success:false,
                message:"Middle ware issue"
            })
        
    }
}