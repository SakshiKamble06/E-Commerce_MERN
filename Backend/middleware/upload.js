const multer=require("multer");
const path=require("path");
const fs=require("fs");

const createFolder=(folderPath)=>{
    if(!fs.existsSync(folderPath)){
        fs.mkdirSync(folderPath,{recursive:true});
    }
};

const storage=(folderName)=>multer.diskStorage({
    destination:(req,file,cb)=>{
        const uploadPath=`uploads/${folderName}`;
        createFolder(uploadPath);
        cb(null,uploadPath);
    },

    filename:(req,file,cb)=>{
        cb(
            null,
            Date.now()+"-"+Math.round(Math.random()*1e9)+path.extname(file.originalname)
        );
    }
});

const fileFilter=(req,file,cb)=>{
    const allowedTypes=[
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/webp"
    ];

    if(!allowedTypes.includes(file.mimetype)){
        return cb(new Error("Only JPG, JPEG, PNG and WEBP files are allowed."));
    }

    cb(null,true);
};

const upload=(folderName)=>multer({
    storage:storage(folderName),
    limits:{
        fileSize:5*1024*1024
    },
    fileFilter
});

module.exports=upload;