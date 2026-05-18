const express = require("express")
const path = require("path")
const multer = require("multer")

const app = express()

const imageStorage = multer.diskStorage({
  destination: "./upload/images",
  filename: (req, file, cb) => {
    const uniqueSuffix = `${file.fieldname}-${Date.now()}`
    const ext = path.extname(file.originalname)
    cb(null, `${uniqueSuffix}${ext}`)
  }
})

const videoStorage = multer.diskStorage({
  destination: "./upload/videos",
  filename: (req, file, cb) => {
    const uniqueSuffix = `${file.fieldname}-${Date.now()}`
    const ext = path.extname(file.originalname)
    cb(null, `${uniqueSuffix}${ext}`)
  }
})

const imageFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"]
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error("Faqat rasmlar qabul qilinadi! (jpeg, png, gif, webp)"), false)
  }
}

const videoFilter = (req, file, cb) => {
  const allowedTypes = ["video/mp4", "video/mpeg", "video/quicktime", "video/x-msvideo"]
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error("Faqat videolar qabul qilinadi! (mp4, mpeg, mov, avi)"), false)
  }
}

const uploadImage = multer({ storage: imageStorage, fileFilter: imageFilter })
const uploadVideo = multer({ storage: videoStorage, fileFilter: videoFilter })

app.use("/images", express.static("upload/images"))
app.use("/videos", express.static("upload/videos"))

app.post("/upload/image", uploadImage.single("upload"), (req, res) => {
  res.status(200).json({
    message: `http://localhost:3000/images/${req.file.filename}`
  })
})

app.post("/upload/video", uploadVideo.single("upload"), (req, res) => {
  res.status(200).json({
    message: `http://localhost:3000/videos/${req.file.filename}`
  })
})

app.use((err, req, res, next) => {
  res.status(400).json({ error: err.message })
})

app.listen(3000, () => {
  console.log("Ishladi")
})