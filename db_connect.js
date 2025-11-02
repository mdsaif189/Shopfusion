const mongoose = require("mongoose")
mongoose.connect(process.env.DB_KEY)
    .then(() => {
        console.log(("database is connected"));

    })
    .catch(error => {
        console.log(error);

    })