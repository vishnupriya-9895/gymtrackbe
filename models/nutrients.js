const mongoose = require("mongoose");
const nutrientSchema = mongoose.Schema({
  title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    Premium: {
      type: Boolean,
      default: false,
    },
});
const nutrientsModel = mongoose.model("nutrients", nutrientSchema);
module.exports = nutrientsModel;
