import path from 'path';
import os from 'os';
import fs from 'fs'
import crypto from 'crypto'


const downloadsPath = path.join(os.homedir(), "Downloads")
// const fileType = {
//     ".jpg": "Images",
//     ".png": "Images",
//     ".jpeg": "Images",

//     ".txt": "Documents",
//     ".pdf": "Documents",

//     ".mp3": "Musics",

//     ".mp4": "Videos"

// }

// fs.readdir(downloadsPath, (err, files) => {
//     if (err) {
//         console.log(`Error ${err}`);
//         return;
//     }
//     if (files) {
//         files.forEach((file) => {
//             console.log(file)
//             const filePath = path.join(downloadsPath, file);
//             const ext = path.extname(file);
//             const folder = fileType[ext];

//             if (folder) {
//                 const folderName = path.join(downloadsPath, folder);
//                 if (!fs.existsSync(folderName)) {
//                     fs.mkdirSync(folderName)
//                 }
//                 const filenewPath = path.join(folderName,file)
//                 fs.rename(filePath,filenewPath,(err)=>{
//                     if(err){
//                         console.log(err)
//                     }
//                    console.log(`Moved ${file} to ${folder}`)
//                 })
//             }



//         })
//     }
// })

const categories = ["Documents","Images","Musics"];
categories.forEach((folder)=>{
    const folderPath = path.join(downloadsPath,folder)
    fs.readdir(folderPath,(err,data)=>{
        if(err){
            console.log("Error Message")
        }
        data.forEach((file)=>{
           const filePathName = path.join(folderPath,file);
           const filenewPath = path.join(downloadsPath,file)
           fs.rename(filePathName,filenewPath,(err)=>{
            if(err){
                console.log("Error Message")
            }
            console.log(`Moved back ${file} to Download Folder`)
           })
        })
    })
})