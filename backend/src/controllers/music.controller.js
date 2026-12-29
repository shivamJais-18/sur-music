const mongoose = require("mongoose");
const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.services");

const text = (value) => (typeof value === "string" ? value.trim() : "");

// Only the artist's name is public. Listeners never see the artist's email.
const ARTIST_FIELDS = "username";

async function createMusic(req, res) {
    const title = text(req.body?.title);
    const file = req.file;

    if (!file) {
        return res.status(400).json({ message: "Choose an audio file to upload" });
    }
    if (!title) {
        return res.status(400).json({ message: "Enter a title for the track" });
    }

    const result = await uploadFile(file.buffer.toString("base64"), file.originalname);
    const music = await musicModel.create({ uri: result.url, title, artist: req.user.id });

    res.status(201).json({
        message: "Music created successfully",
        music: { id: music._id, uri: music.uri, title: music.title, artist: music.artist },
    });
}

// GET /api/music?page=1&limit=20&search=abc&mine=true
async function getAllMusics(req, res) {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
    const search = text(req.query.search);

    const filter = {};
    if (search) {
        filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
    }
    if (req.query.mine === "true") {
        filter.artist = req.user.id;
    }

    const [musics, total] = await Promise.all([
        musicModel
            .find(filter)
            .sort({ _id: -1 })
            .skip((page - 1) * limit)
            .limit(limit)
            .populate("artist", ARTIST_FIELDS),
        musicModel.countDocuments(filter),
    ]);

    res.status(200).json({
        message: "Musics fetched successfully",
        musics,
        page,
        totalPages: Math.ceil(total / limit),
        total,
    });
}

async function createAlbum(req, res) {
    const title = text(req.body?.title);
    const musics = req.body?.musics;

    if (!title || !Array.isArray(musics) || musics.length === 0) {
        return res.status(400).json({ message: "Enter a title and pick at least one track" });
    }

    const ids = [...new Set(musics)];
    const allValid = ids.every((id) => typeof id === "string" && mongoose.isValidObjectId(id));
    const owned = allValid ? await musicModel.countDocuments({ _id: { $in: ids }, artist: req.user.id }) : 0;
    if (owned !== ids.length) {
        return res.status(400).json({ message: "An album can only contain your own tracks" });
    }

    const album = await albumModel.create({ title, artist: req.user.id, musics: ids });
    res.status(201).json({
        message: "Album created successfully",
        album: { id: album._id, title: album.title, artist: album.artist, musics: album.musics },
    });
}

async function getAllAlbums(req, res) {
    const albums = await albumModel.find().sort({ _id: -1 }).select("title artist").populate("artist", ARTIST_FIELDS);
    res.status(200).json({ message: "Albums fetched successfully", albums });
}

async function getAlbumById(req, res) {
    const { albumId } = req.params;
    const album = mongoose.isValidObjectId(albumId)
        ? await albumModel
              .findById(albumId)
              .populate("artist", ARTIST_FIELDS)
              .populate({ path: "musics", populate: { path: "artist", select: ARTIST_FIELDS } })
        : null;

    if (!album) {
        return res.status(404).json({ message: "Album not found" });
    }
    res.status(200).json({ message: "Album fetched successfully", album });
}

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById };
