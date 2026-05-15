const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();

/* MIDDLEWARE */

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

/* MYSQL CONNECTION */

const db = mysql.createConnection({

  host: "localhost",
  user: "root",
  password: "",
  database: "postsystem"

});

db.connect((err) => {

  if (err) {

    console.log(err);

  } else {

    console.log("MySQL Connected");

  }

});

/* MULTER STORAGE */

const storage = multer.diskStorage({

  destination: (req, file, cb) => {

    cb(null, path.join(__dirname, "../uploads"));

  },

  filename: (req, file, cb) => {

    cb(null, Date.now() + path.extname(file.originalname));

  }

});

const upload = multer({ storage });

/* CREATE POST */

app.post("/createPost", upload.single("image"), (req, res) => {

  try {

    const username = req.body.username;

    const content = req.body.content;

    const image = req.file ? req.file.filename : "";

    const sql =
      "INSERT INTO posts(username, content, image, likes) VALUES (?, ?, ?, ?)";

    db.query(sql, [username, content, image, 0], (err, result) => {

      if (err) {

        console.log(err);

        res.send("Database Error");

      } else {

        res.send("Post Created");

      }

    });

  } catch (error) {

    console.log(error);

    res.send(error);

  }

});

/* GET POSTS */

app.get("/posts", (req, res) => {

  db.query("SELECT * FROM posts", (err, result) => {

    if (err) {

      console.log(err);

      res.send(err);

    } else {

      res.send(result);

    }

  });

});

/* SERVER */

app.listen(5000, () => {

  console.log("Server Running On Port 5000");

});
