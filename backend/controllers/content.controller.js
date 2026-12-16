import { contentPrompts } from "../prompts/contentprompt.js"
import { llm } from "../utlis/llm.js"
import { prisma } from "../utlis/prisma.js"




export const generateContent = async (req,res)=>{
    try {

        const  {topic ,type,keywords ="",instructions = ""} = req.body
  




        if(!contentPrompts[type] || !topic?.trim()){
            return res.status(400).json({
                success:false,
                message:"Valid content type and topic are required"
            })
        }


        if(!req.userId){
            return res.status(402).json({
                success:false,
                message:"Authencation is required"
            })

        }

        const prompt = `
${contentPrompts[type]}

Topic: ${topic.trim()}
Keywords: ${keywords.trim() || "Choose relevant keywords"}
Additional instructions: ${instructions.trim() || "None"}

Important rules:
1. Return only the final, ready-to-publish content.
2. Never output raw Markdown formatting symbols such as **, *, or esca
like \\*.
3. For YouTube descriptions and Instagram captions, include releva
end.
4. Keep the content relevant to the selected platform.
5. Do not include explanations about how the content was generated`


const response = await llm.invoke(prompt)

   const genratedText = typeof response.content === "string" ?response.content.trim():response.content.filter((item)=>item.type === "text")
   .map((item)=>item.text)
   .join("\n")
   .trim()

   if(!genratedText){
    return res.status(502).json({
                success:false,
                message:"Empty Content as been given"
            })

   }
   const savedContent = await prisma.generatedContent.create({
    data:{
        title:topic.trim(),
        prompt,
        content:genratedText,
        type,
        userId:req.userId
    }


  


   })





     return res.status(201).json({
        success:true,
        message:"Content Saved sucessfully",
        content:savedContent.content,
        generatedContent:savedContent

     })
        
    } catch (error) {
        console.log(error.message);
        
         return res.status(500).json({
        success:false,
        message:"Content fetching error",
        
     })
        
    }
}


export const getMyContent = async (req,res)=>{
    try {

        const page = Math.max(1,(req.query.page)||1)
        // iska 1 se bara ya eqal hona data
        const limit = 5
        const skip = (page-1)*limit

        const contents = await prisma.generatedContent.findMany({
            where:{
                userId:req.userId
            },
            orderBy:{
                createdAt:"desc"
            },
            skip,
            take:limit
        })


const totalContent = await prisma.generatedContent.count({
     where:{
                userId:req.userId
            },

})

return res.status(200).json({
    success:true,
    message:"Content fetched successfully",
    contents,
    currentPage:page,
    totalPages:Math.ceil(totalContent/limit),
    totalContent
})
        
    } catch (error) {
        console.log(error.message);
        
         return res.status(500).json({
        success:false,
        message:"Unable to get all contents",
        
     })
        
        
        
    }
}