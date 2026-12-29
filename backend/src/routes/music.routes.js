const express = require("express");
const multer = require("multer");
const musicController = require("../controllers/music.controller");
const { authUser, authArtist } = require("../middlewares/auth.middleware");

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 15 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("audio/")) return cb(null, true);
        cb(Object.assign(new Error("Only audio files can be uploaded"), { status: 400 }));
    },
});

const router = express.Router();

router.post("/upload", authArtist, upload.single("music"), musicController.createMusic);
router.post("/album", authArtist, musicController.createAlbum);

router.get("/", authUser, musicController.getAllMusics);
router.get("/albums", authUser, musicController.getAllAlbums);
router.get("/albums/:albumId", authUser, musicController.getAlbumById);

module.exports = router;
