import fs from "fs";

const deleteLocalFile = async (req, res, next) => {
    if (!req.file) return next();

    await fs.rm(req.file.path, { force: true }, (err) => {      //deleteing image file
        if (err) console.log(err);
    });

    return next();
};

export default deleteLocalFile;